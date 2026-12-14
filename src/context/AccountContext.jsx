import { createContext, useContext, useEffect, useState } from 'react';
import { XU_WELCOME } from '../data/demoData';

const AccountContext = createContext(null);
const STORAGE_KEY = 'mam-nha-account-v1';
/** Saved taste notes ("ghi chú khẩu vị"): at most 5, each fits a cart note. The first one is filled in by default. */
export const NOTES_MAX = 5;
export const NOTE_MAX = 240;

function readAccount() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!parsed || typeof parsed.name !== 'string' || typeof parsed.phone !== 'string') return null;
    return {
      name: parsed.name.slice(0, 60),
      phone: parsed.phone.slice(0, 15),
      xu: Number.isInteger(parsed.xu) && parsed.xu >= 0 ? parsed.xu : 0,
      orders: Array.isArray(parsed.orders) ? parsed.orders.slice(0, 20) : [],
      notes: Array.isArray(parsed.notes)
        ? parsed.notes.filter((n) => typeof n === 'string' && n.trim()).map((n) => n.slice(0, NOTE_MAX)).slice(0, NOTES_MAX)
        : [],
    };
  } catch {
    // corrupt or blocked storage means signed out, same as a first visit
    return null;
  }
}

// shortcut: account lives only in this browser's localStorage, no password or server; replace with real auth when a backend exists
export function AccountProvider({ children }) {
  const [account, setAccount] = useState(readAccount);

  useEffect(() => {
    try {
      if (account) localStorage.setItem(STORAGE_KEY, JSON.stringify(account));
      else localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* storage blocked: account stays for this session only */
    }
  }, [account]);

  const value = {
    account,
    signIn: (name, phone) =>
      setAccount((prev) =>
        prev && prev.phone === phone ? { ...prev, name } : { name, phone, xu: XU_WELCOME, orders: [], notes: [] }
      ),
    signOut: () => setAccount(null),
    /** Adds a note (or moves an existing one) to the front, so the newest is the default. False when the list is full. */
    saveNote: (text) => {
      const note = text.trim().slice(0, NOTE_MAX);
      if (!account || !note) return false;
      if (!account.notes.includes(note) && account.notes.length >= NOTES_MAX) return false;
      setAccount((prev) => prev && { ...prev, notes: [note, ...prev.notes.filter((n) => n !== note)] });
      return true;
    },
    removeNote: (note) => setAccount((prev) => prev && { ...prev, notes: prev.notes.filter((n) => n !== note) }),
    makeDefaultNote: (note) => setAccount((prev) => prev && { ...prev, notes: [note, ...prev.notes.filter((n) => n !== note)] }),
    recordOrder: (order, spentXu, earnedXu) =>
      setAccount((prev) =>
        prev && {
          ...prev,
          xu: prev.xu - spentXu + earnedXu,
          orders: [
            { id: order.id, kitchenName: order.kitchenName, total: order.total, createdAt: order.createdAt },
            ...prev.orders,
          ].slice(0, 20),
        }
      ),
  };

  return <AccountContext.Provider value={value}>{children}</AccountContext.Provider>;
}

export const useAccount = () => useContext(AccountContext);
