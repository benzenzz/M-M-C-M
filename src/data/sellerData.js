import { applySellerMenus, getProductsForKitchen, kitchens, products } from './demoData';
import { ORDERS_LOG, readLog } from './localLog';

/** Order flow a kitchen walks each order through. `next` is the one action offered for it. */
export const ORDER_STATUS = {
  new: { label: 'Chờ nhận', tone: 'warn', next: 'cooking', action: 'Nhận đơn', done: 'Đã nhận' },
  cooking: { label: 'Đang nấu', tone: 'info', next: 'ready', action: 'Báo nấu xong', done: 'Đã báo nấu xong' },
  ready: { label: 'Chờ giao', tone: 'info', next: 'done', action: 'Đã giao cho tài xế', done: 'Đã giao cho tài xế' },
  done: { label: 'Đã giao', tone: 'ok' },
  cancelled: { label: 'Đã huỷ', tone: 'off' },
};

export const WEEKDAY = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
export const OPEN_DAYS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

/** A Date for `offset` days from today (0 = today, -1 = yesterday). */
export function dayDate(offset) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d;
}

export const shortDate = (d) => `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`;
export const dayLabel = (offset) => (offset === 0 ? 'Hôm nay' : offset === -1 ? 'Hôm qua' : `${WEEKDAY[dayDate(offset).getDay()]} ${shortDate(dayDate(offset))}`);

const CUSTOMERS = [
  ['Chị Lan', '0901 234 567'], ['Anh Minh', '0912 345 678'], ['Chị Thảo', '0938 112 233'], ['Phòng Kế toán', '0283 822 4455'],
  ['Anh Quân', '0977 556 677'], ['Chị Hà', '0909 887 766'], ['Anh Tuấn', '0918 223 344'], ['Chị Vy', '0932 667 788'],
];
const PLACES = [
  'Tầng 12, 45 Võ Văn Tần, Quận 3', 'Tầng 5, 72 Lê Thánh Tôn, Quận 1', 'Sảnh B, 180 Nam Kỳ Khởi Nghĩa, Quận 3',
  'Tầng 8, 45 Võ Văn Tần, Quận 3', 'Tầng 3, 110 Pasteur, Quận 1', 'Tầng 6, 110 Pasteur, Quận 1',
];
const TIMES = ['10:45', '11:00', '11:15', '11:30', '11:45', '12:00'];
const PAYMENTS = ['Tiền mặt khi nhận', 'Chuyển khoản', 'Ví MoMo'];

// Today's queue: [customer, place, time, items as [dish index, qty], status, note]
const TODAY = [
  [0, 0, '11:15', [[0, 2], [1, 1]], 'new', 'Ít cay giúp mình nhé'],
  [1, 1, '11:30', [[2, 1]], 'new'],
  [2, 2, '11:30', [[0, 1], [2, 1], [1, 1]], 'cooking'],
  [3, 3, '11:45', [[0, 4], [1, 4]], 'cooking', 'Chia 4 phần riêng'],
  [4, 4, '11:00', [[1, 2]], 'ready'],
  [5, 5, '10:45', [[2, 1], [0, 1]], 'done'],
];

function makeOrder(kitchenId, dishes, n, day, [who, place, time, items, status, note]) {
  const lines = items.map(([index, qty]) => {
    const dish = dishes[index % dishes.length];
    return { productId: dish.id, name: dish.name, priceVnd: dish.priceVnd, qty };
  });
  const [customer, phone] = CUSTOMERS[who % CUSTOMERS.length];
  return {
    id: `MN-${n}`,
    kitchenId,
    day,
    time,
    customer,
    phone,
    place: PLACES[place % PLACES.length],
    lines,
    note: note ?? '',
    payment: PAYMENTS[n % PAYMENTS.length],
    status,
    total: lines.reduce((sum, l) => sum + l.priceVnd * l.qty, 0),
  };
}

const ORDER_STATUS_KEY = 'mam-nha-order-status-v1';

/** Status a kitchen (or the admin) gave each order id: `{ 'MN-1031': 'cooking' }`. The seller channel and the admin page both read it. */
function readOrderStatus() {
  try {
    const parsed = JSON.parse(localStorage.getItem(ORDER_STATUS_KEY));
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch {
    // unreadable storage: every order shows its starting status
    return {};
  }
}

/** Saves one order's status for both channels; false when the browser refuses. */
export function saveOrderStatus(id, status) {
  try {
    localStorage.setItem(ORDER_STATUS_KEY, JSON.stringify({ ...readOrderStatus(), [id]: status }));
    return true;
  } catch {
    return false;
  }
}

/** Orders a buyer placed in this browser, so the kitchen sees them arrive. */
function loggedOrders(kitchenId) {
  return readLog(ORDERS_LOG)
    .filter((o) => o.kitchenId === kitchenId && Array.isArray(o.items))
    .map((o) => {
      const lines = o.items.map((i) => ({ productId: i.productId, name: String(i.name), priceVnd: Number(i.priceVnd) || 0, qty: Number(i.quantity) || 1 }));
      return {
        id: o.id,
        kitchenId,
        day: 0,
        time: o.schedule ? `${o.schedule.date} ${o.schedule.slot}` : 'Sớm nhất',
        customer: o.recipient?.name || 'Khách',
        phone: o.recipient?.phone || '',
        place: o.recipient?.address || '',
        lines,
        note: [o.recipient?.note, ...o.items.map((i) => i.note)].filter(Boolean).join(' · '),
        payment: o.payment || 'Tiền mặt khi nhận',
        status: 'new',
        total: Number(o.total ?? o.subtotal) || 0,
      };
    });
}

/** Today's queue plus six days of delivered history, built from the kitchen's own menu. */
export function buildOrders(kitchenId) {
  const k = kitchens.findIndex((x) => x.id === kitchenId);
  const dishes = getProductsForKitchen(kitchenId).filter((d) => d.isAvailable);
  let n = 1031 - k * 50; // ids stay unique across kitchens so one status map can serve the admin page too
  const today = TODAY.map((seed) => makeOrder(kitchenId, dishes, n--, 0, seed));
  const past = [];
  for (let day = -1; day >= -6; day -= 1) {
    const count = 4 + ((-day * 3 + k) % 4);
    for (let i = 0; i < count; i += 1) {
      const seed = [
        -day * 5 + i,
        -day + i * 2,
        TIMES[(i * 2 - day) % TIMES.length],
        [[i - day, 1 + ((i + k) % 2)], ...(i % 2 ? [[i + 1, 1]] : [])],
        day === -3 && i === 1 ? 'cancelled' : 'done',
      ];
      past.push(makeOrder(kitchenId, dishes, n--, day, seed));
    }
  }
  const saved = readOrderStatus();
  return [...loggedOrders(kitchenId), ...today, ...past].map((o) => (saved[o.id] ? { ...o, status: saved[o.id] } : o));
}

/** Every kitchen's orders from today, newest ids first: what the admin page lists, with the same statuses the kitchens see. */
export function platformOrders() {
  return kitchens
    .flatMap((k) => buildOrders(k.id).filter((o) => o.day === 0))
    .sort((a, b) => Number(b.id.slice(3)) - Number(a.id.slice(3)));
}

/** Revenue counts orders the kitchen has accepted and not cancelled. */
export const earns = (o) => o.status !== 'new' && o.status !== 'cancelled';

const PHONES = ['0283 930 1122', '0283 844 5566', '0283 822 7788', '0283 899 3344', '0234 382 5566'];
const ADDRESSES = [
  '18 Trần Quốc Thảo, Quận 3, TP. HCM', '25 Phan Xích Long, Phú Nhuận, TP. HCM', '9 Tôn Thất Thiệp, Quận 1, TP. HCM',
  '41 Hoàng Hoa Thám, Bình Thạnh, TP. HCM', '12 Nguyễn Trãi, Quận 5, TP. HCM',
];

export function defaultStore(kitchen) {
  const i = kitchens.indexOf(kitchen);
  return {
    name: kitchen.name,
    summary: kitchen.summary,
    address: ADDRESSES[i % ADDRESSES.length],
    phone: PHONES[i % PHONES.length],
    opensAt: '09:30',
    closesAt: '13:30',
    days: OPEN_DAYS.slice(0, 6),
    cover: '',
  };
}

const STORE_KEY = 'mam-nha-seller-v1';

function readAll() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORE_KEY));
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    // unreadable storage: start from the built-in kitchen
    return {};
  }
}

const isDish = (d) => d && typeof d.id === 'string' && typeof d.name === 'string' && Number.isFinite(d.priceVnd);

/** The kitchen's saved store info and menu, falling back to the built-in data. */
export function readSeller(kitchen) {
  const saved = readAll()[kitchen.id] ?? {};
  const store = { ...defaultStore(kitchen), ...(saved.store && typeof saved.store === 'object' ? saved.store : {}) };
  const dishes = Array.isArray(saved.dishes) && saved.dishes.every(isDish) ? saved.dishes : products.filter((p) => p.kitchenId === kitchen.id);
  return { store, dishes };
}

const BASE_IMAGE = Object.fromEntries(kitchens.map((k) => [k.id, k.image]));
/** The kitchen's built-in tray photo, shown until the seller uploads a cover. */
export const baseImage = (kitchenId) => BASE_IMAGE[kitchenId];

/** Pushes every saved menu and cover photo into the buyer-side catalog. */
function syncMenus(all) {
  for (const k of kitchens) {
    const cover = all[k.id]?.store?.cover;
    k.image = typeof cover === 'string' && cover.startsWith('data:image/') ? cover : BASE_IMAGE[k.id];
  }
  applySellerMenus(
    Object.fromEntries(
      Object.entries(all)
        .filter(([, v]) => Array.isArray(v?.dishes) && v.dishes.every(isDish))
        .map(([id, v]) => [id, v.dishes])
    )
  );
}
syncMenus(readAll());

/** Saves one part ('store' or 'dishes'); returns false when the browser refuses (full or blocked). */
export function saveSeller(kitchenId, part, value) {
  const all = readAll();
  all[kitchenId] = { ...all[kitchenId], [part]: value };
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(all));
    syncMenus(all);
    return true;
  } catch {
    return false;
  }
}
