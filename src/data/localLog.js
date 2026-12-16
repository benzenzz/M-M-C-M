// shortcut: orders and support tickets live only in this browser's localStorage; replace with an API when a backend exists.
export const ORDERS_LOG = 'mam-nha-orders-v1';
export const TICKETS_LOG = 'mam-nha-tickets-v1';
export const APPLICATIONS_LOG = 'mam-nha-applications-v1';
const APPLICATION_DECISIONS = 'mam-nha-application-decisions-v1';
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

/** Kitchen sign-up applications the admin has already decided: `{ [id]: 'approved' | 'rejected' }`. */
export function readApplicationDecisions() {
  try {
    const parsed = JSON.parse(localStorage.getItem(APPLICATION_DECISIONS));
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch {
    // unreadable storage: every application shows as waiting
    return {};
  }
}

export function saveApplicationDecision(id, decision) {
  try {
    localStorage.setItem(APPLICATION_DECISIONS, JSON.stringify({ ...readApplicationDecisions(), [id]: decision }));
  } catch {
    // storage blocked: the decision lasts until the page reloads
  }
}

export const TICKET_STATUS = 'mam-nha-ticket-status-v1';
/** How a kitchen is handling a customer's support request. */
export const HANDLING = { new: 'Chưa nhận', handling: 'Đang xử lý', done: 'Đã xử lý' };

/** Support requests that exist before anyone writes one; `kitchenId` routes them to that kitchen's seller channel. */
export const SEED_TICKETS = [
  { id: 'HT-10231', topic: 'Đơn hàng đang giao', orderId: 'MN-1038', kitchenId: 'bep-nang', phone: '0901 234 567', message: 'Đã quá giờ hẹn 15 phút mà chưa thấy shipper gọi.', createdAt: 'Hôm nay 11:52' },
  { id: 'HT-10233', topic: 'Món có vấn đề', orderId: 'MN-1041', kitchenId: 'bep-nang', phone: '0912 345 678', message: 'Canh chua giao thiếu phần rau ăn kèm.', createdAt: 'Hôm nay 12:20' },
  { id: 'HT-10228', topic: 'Thanh toán, Mâm Xu, voucher', orderId: '', phone: '0987 654 321', message: 'Đơn trước không thấy cộng xu vào tài khoản.', createdAt: 'Hôm qua 13:05', resolved: true },
];

export const allTickets = () => [...readLog(TICKETS_LOG), ...SEED_TICKETS];

/** Kitchen handling state per ticket id: `{ status: 'handling' | 'done', reply, at }`. Missing = not yet taken. */
export function readTicketStatus() {
  try {
    const parsed = JSON.parse(localStorage.getItem(TICKET_STATUS));
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch {
    // unreadable storage: every ticket shows as not yet taken
    return {};
  }
}

/** Saves one ticket's handling state; returns the new map, or null when the browser refuses. */
export function saveTicketStatus(id, entry) {
  const next = { ...readTicketStatus(), [id]: entry };
  try {
    localStorage.setItem(TICKET_STATUS, JSON.stringify(next));
    return next;
  } catch {
    return null;
  }
}
