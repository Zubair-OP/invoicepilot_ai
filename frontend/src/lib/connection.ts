/**
 * Tracks whether the API is reachable, so the app can explain a slow or offline
 * server in one place instead of leaving every section spinning.
 */
export type ConnectionState = "ok" | "slow" | "down";

let state: ConnectionState = "ok";
const listeners = new Set<() => void>();

export function setConnectionState(next: ConnectionState): void {
  if (next === state) return;
  state = next;
  listeners.forEach((listener) => listener());
}

export function getConnectionState(): ConnectionState {
  return state;
}

export function subscribeToConnection(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
