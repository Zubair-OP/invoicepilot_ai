import IORedis, { type Redis } from "ioredis";
import { z } from "zod";
import { env } from "../../config/env.js";
import { logger } from "../../observability/logger.js";
import type { RequestUser } from "../types/index.js";

const authCacheSchema = z.object({
  userId: z.string(),
  clerkId: z.string(),
  role: z.enum(["USER", "ADMIN"]),
});

let client: Redis | null = null;
let unavailableUntil = 0;

function createClient() {
  return new IORedis({
    host: env.REDIS_HOST,
    port: env.REDIS_PORT,
    password: env.REDIS_PASSWORD || undefined,
    lazyConnect: true,
    enableOfflineQueue: false,
    maxRetriesPerRequest: 1,
  });
}

async function getClient(): Promise<Redis | null> {
  if (!env.REDIS_ENABLED || Date.now() < unavailableUntil) return null;

  client ??= createClient();

  if (client.status === "ready") return client;

  try {
    await client.connect();
    return client;
  } catch (error) {
    unavailableUntil = Date.now() + 30_000;
    logger.warn({ err: error }, "Redis cache unavailable");
    return null;
  }
}

function markUnavailable(error: unknown) {
  unavailableUntil = Date.now() + 30_000;
  logger.warn({ err: error }, "Redis cache operation failed");
}

export async function cacheGetAuthUser(clerkId: string): Promise<RequestUser | null> {
  const redis = await getClient();
  if (!redis) return null;

  try {
    const value = await redis.get(`auth:user:${clerkId}`);
    if (!value) return null;

    const parsed: unknown = JSON.parse(value);
    const result = authCacheSchema.safeParse(parsed);
    return result.success ? result.data : null;
  } catch (error) {
    markUnavailable(error);
    return null;
  }
}

export async function cacheSetAuthUser(user: RequestUser): Promise<void> {
  const redis = await getClient();
  if (!redis) return;

  try {
    await redis.set(`auth:user:${user.clerkId}`, JSON.stringify(user), "EX", 300);
  } catch (error) {
    markUnavailable(error);
  }
}

export async function invalidateAuthUser(clerkId: string): Promise<void> {
  const redis = await getClient();
  if (!redis) return;

  try {
    await redis.del(`auth:user:${clerkId}`);
  } catch (error) {
    markUnavailable(error);
  }
}

export async function claimIdempotencyKey(key: string, ttlSeconds: number): Promise<boolean> {
  const redis = await getClient();
  if (!redis) return true;

  try {
    const result = await redis.set(`idempotency:${key}`, "1", "EX", ttlSeconds, "NX");
    return result === "OK";
  } catch (error) {
    markUnavailable(error);
    return true;
  }
}

export async function releaseIdempotencyKey(key: string): Promise<void> {
  const redis = await getClient();
  if (!redis) return;

  try {
    await redis.del(`idempotency:${key}`);
  } catch (error) {
    markUnavailable(error);
  }
}

/**
 * Fixed-window rate limiter keyed by an arbitrary string (use `userId`, not IP —
 * IP limits are trivially shared and don't map to per-tenant cost). Returns the
 * current count and whether the request is allowed. Fails open when Redis is
 * down: a cache outage must not block legitimate work.
 */
export async function incrementRateLimit(
  key: string,
  limit: number,
  windowSeconds: number
): Promise<{ allowed: boolean; count: number; limit: number }> {
  const redis = await getClient();
  if (!redis) return { allowed: true, count: 0, limit };

  try {
    const redisKey = `ratelimit:${key}`;
    const count = await redis.incr(redisKey);
    // Set the TTL only on the first hit of the window, so the window doesn't
    // slide forward on every request.
    if (count === 1) await redis.expire(redisKey, windowSeconds);
    return { allowed: count <= limit, count, limit };
  } catch (error) {
    markUnavailable(error);
    return { allowed: true, count: 0, limit };
  }
}

// ─── Generic integer cache (used for plan-usage counts) ──
// Keys are fully formed by the caller (e.g. billing/limits). All helpers fail
// open when Redis is down so a cache outage never blocks billing enforcement or
// creation — the DB recount reconciles on the next cache miss.

export async function cacheGetInt(key: string): Promise<number | null> {
  const redis = await getClient();
  if (!redis) return null;

  try {
    const value = await redis.get(key);
    return value === null ? null : Number(value);
  } catch (error) {
    markUnavailable(error);
    return null;
  }
}

export async function cacheSetInt(key: string, value: number, ttlSeconds: number): Promise<void> {
  const redis = await getClient();
  if (!redis) return;

  try {
    await redis.set(key, value, "EX", ttlSeconds);
  } catch (error) {
    markUnavailable(error);
  }
}

// ─── Generic JSON cache (used for dashboard/analytics snapshots) ──
// Stores a whole object serialised to JSON. Fails open when Redis is down so a
// cache outage falls back to a fresh aggregation rather than an empty dashboard.

export async function cacheGetJSON(key: string): Promise<unknown | null> {
  const redis = await getClient();
  if (!redis) return null;

  try {
    const value = await redis.get(key);
    return value === null ? null : (JSON.parse(value) as unknown);
  } catch (error) {
    markUnavailable(error);
    return null;
  }
}

export async function cacheSetJSON(key: string, value: unknown, ttlSeconds: number): Promise<void> {
  const redis = await getClient();
  if (!redis) return;

  try {
    await redis.set(key, JSON.stringify(value), "EX", ttlSeconds);
  } catch (error) {
    markUnavailable(error);
  }
}

export async function cacheDelete(key: string): Promise<void> {
  const redis = await getClient();
  if (!redis) return;

  try {
    await redis.del(key);
  } catch (error) {
    markUnavailable(error);
  }
}

/** Atomically increments a Redis integer (returns the new value). */
export async function cacheIncrement(key: string, ttlSeconds: number): Promise<number> {
  const redis = await getClient();
  if (!redis) return 0;

  try {
    const count = await redis.incr(key);
    if (count === 1) await redis.expire(key, ttlSeconds);
    return count;
  } catch (error) {
    markUnavailable(error);
    return 0;
  }
}

export async function closeRedisCache(): Promise<void> {
  if (!client) return;
  await client.quit();
  client = null;
}
