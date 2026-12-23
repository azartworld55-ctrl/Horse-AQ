import { world } from "@minecraft/server";

// Diagnostics: every caught error is counted and written to the content log.
// The last errors can be shown to a player with /scriptevent hs:diag.

const MAX_RECENT = 40;
const recent: string[] = [];
const counts = new Map<string, { n: number; last: number }>();
let total = 0;

export function logError(context: string, err: unknown): void {
  total++;
  let msg: string;
  if (err instanceof Error) msg = `${err.name}: ${err.message}`;
  else {
    try {
      msg = typeof err === "string" ? err : JSON.stringify(err);
    } catch {
      msg = String(err);
    }
  }
  if (!msg) msg = "unknown error";
  const key = `${context}|${msg}`;
  const now = Date.now();
  const rec = counts.get(key) ?? { n: 0, last: 0 };
  rec.n++;
  counts.set(key, rec);
  // Log the first 3 hits and then at most one every 30 seconds per unique error.
  if (rec.n <= 3 || now - rec.last > 30000) {
    rec.last = now;
    const line = `[${new Date(now).toISOString()}] ${context}: ${msg}`;
    recent.push(line);
    if (recent.length > MAX_RECENT) recent.shift();
    try {
      const c = (globalThis as any).console;
      if (c && typeof c.warn === "function") c.warn(`[hs:diag] ${line}`);
    } catch {
      // console is not available on some hosts
    }
  }
}

export function errorTotal(): number {
  return total;
}

export function uniqueErrorCount(): number {
  return counts.size;
}

export function recentErrors(limit = 10): string[] {
  return recent.slice(-limit);
}

export function errorBreakdown(limit = 5): string[] {
  return [...counts.entries()]
    .sort((a, b) => b[1].n - a[1].n)
    .slice(0, limit)
    .map(([key, rec]) => {
      const i = key.indexOf("|");
      return `${i >= 0 ? key.slice(0, i) : "?"}: ${i >= 0 ? key.slice(i + 1) : key} ×${rec.n}`;
    });
}

// v2.1 admin: /scriptevent hs:diag clear resets the in-memory error journal.
export function clearErrors(): void {
  recent.length = 0;
  counts.clear();
  total = 0;
}

export function sendDiag(player: any): void {
  try {
    const lines = recentErrors(10);
    if (lines.length === 0) {
      player.sendMessage(`§a[hs:diag] §rОшибок нет. Всего перехвачено: ${total}.`);
      return;
    }
    player.sendMessage(`§6[hs:diag] §rПоследние ошибки (всего перехвачено: ${total}):\n§7${lines.join("\n§7")}`);
  } catch (e) {
    logError("sendDiag", e);
  }
}

export function safeHandler<E>(context: string, handler: (ev: E) => void): (ev: E) => void {
  return (ev: E) => {
    try {
      handler(ev);
    } catch (e) {
      logError(context, e);
    }
  };
}

export function safeTick(context: string, fn: () => void): void {
  try {
    fn();
  } catch (e) {
    logError(context, e);
  }
}

export { world };
