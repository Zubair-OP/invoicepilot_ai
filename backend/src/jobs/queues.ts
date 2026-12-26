import { Queue } from "bullmq";
import IORedis from "ioredis";
import { env } from "../config/env.js";
import { logger } from "../observability/logger.js";

// Shared connection options for every BullMQ Queue and Worker. `maxRetriesPerRequest:
// null` is required by BullMQ for blocking commands. Workers must not share a
// connection with queues (a blocking worker would stall queue operations), so
// each Worker builds its own IORedis from these options.
export const redisConnectionOptions = {
  host: env.REDIS_HOST,
  port: env.REDIS_PORT,
  password: env.REDIS_PASSWORD,
  maxRetriesPerRequest: null,
};

const connection = env.REDIS_ENABLED ? new IORedis(redisConnectionOptions) : null;

let lastRedisErrorLoggedAt = 0;
connection?.on("error", (err) => {
  // ioredis reconnects forever; log at most once a minute so an outage is
  // visible without flooding the logs.
  if (Date.now() - lastRedisErrorLoggedAt < 60_000) return;
  lastRedisErrorLoggedAt = Date.now();
  logger.error({ err }, "Redis unavailable, background jobs are paused");
});

/**
 * Whether jobs can be enqueued right now. BullMQ calls wait indefinitely while
 * Redis is unreachable, so request handlers must check this before `queue.add`.
 */
export function isRedisReady(): boolean {
  return connection?.status === "ready";
}

function createQueue(name: string): Queue {
  // Without Redis there is no queue; callers are guarded by `isRedisReady()`.
  if (!connection) return null as unknown as Queue;
  const queue = new Queue(name, { connection });
  // The shared connection above already reports outages.
  queue.on("error", () => {});
  return queue;
}

export const emailQueue = createQueue("email");
export const invoiceQueue = createQueue("invoice");

// Carries the daily overdue/reminder sweep (Phase 7). The sweep is scheduled as a
// BullMQ Job Scheduler (see jobs/scheduler.ts) and consumed by the reminder
// worker in the dedicated worker process.
export const reminderQueue = createQueue("reminder");

export async function closeQueues() {
  if (!connection) return;
  if (!isRedisReady()) {
    connection.disconnect();
    return;
  }
  await emailQueue.close();
  await invoiceQueue.close();
  await reminderQueue.close();
  await connection.quit();
}
