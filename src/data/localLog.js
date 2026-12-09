// shortcut: orders and support tickets live only in this browser's localStorage; replace with an API when a backend exists.
export const ORDERS_LOG = 'mam-nha-orders-v1';
export const TICKETS_LOG = 'mam-nha-tickets-v1';
const MAX = 50;

export function readLog(key) {
  try {
    const parsed = JSON.parse(localStorage.getItem(key));
    return Array.isArray(parsed) ? parsed.filter((x) => x && typeof x.id === 'string') : [];
  } catch {
    // unreadable storage: treat as empty log
    return [];
  }
}

export function appendLog(key, item) {
  try {
    localStorage.setItem(key, JSON.stringify([item, ...readLog(key)].slice(0, MAX)));
  } catch {
    // storage full or blocked: the customer flow still continues
  }
}
