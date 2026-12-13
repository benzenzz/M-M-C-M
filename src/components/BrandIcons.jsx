/**
 * MÂM NHÀ icon set. One grid (24), one stroke (1.9, round caps and joins), currentColor only.
 * Drawn from objects on a Vietnamese home table, so the set reads as one family with the mark.
 */
const PATHS = {
  // Interface
  search: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5L20 20" /></>,
  account: <><circle cx="12" cy="8.5" r="3.6" /><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5" /></>,
  cart: <><path d="M3 17h18" /><path d="M5.5 17a6.5 6 0 0 1 13 0" /><path d="M12 11V9.2" /><path d="M10.6 9h2.8" /></>,
  kitchen: <><path d="M3.5 11L12 4.5l8.5 6.5" /><path d="M6 9.5V19.5h12V9.5" /><path d="M9.3 14.5h5.4a2.7 2.4 0 0 1-5.4 0z" /></>,
  favorite: <path d="M12 19.5s-7.5-4.4-7.5-9.6A4.1 4.1 0 0 1 12 7.6a4.1 4.1 0 0 1 7.5 2.3c0 5.2-7.5 9.6-7.5 9.6z" />,
  delivery: <><rect x="6" y="9" width="12" height="4" rx="1.2" /><rect x="6" y="13" width="12" height="4" rx="1.2" /><rect x="6.8" y="17" width="10.4" height="3" rx="1" /><path d="M8 9V6.5a4 3 0 0 1 8 0V9" /></>,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  arrow: <path d="M5 12h13M13.5 7.5L18 12l-4.5 4.5" />,
  chevron: <path d="M9.5 6l6 6-6 6" />,
  filter: <><path d="M4 7h9M17 7h3M4 17h3M11 17h9" /><circle cx="15" cy="7" r="2" /><circle cx="9" cy="17" r="2" /></>,
  // Categories
  kho: <><path d="M4.5 10h15" /><path d="M6 10c0 5.2 2.6 8.5 6 8.5s6-3.3 6-8.5" /><path d="M3 10.6h1.5M19.5 10.6H21" /><path d="M8.6 13.2c1.1.8 2.3.8 3.4 0s2.3-.8 3.4 0" /><path d="M10.5 7.5c.6-.8.6-1.6 0-2.4M13.5 7.5c.6-.8.6-1.6 0-2.4" /></>,
  chien: <><path d="M3 11.5h12c0 3-2.7 5.3-6 5.3s-6-2.3-6-5.3z" /><path d="M15 12.6l6-2.4" /><path d="M6.5 8.6c.6-.8.6-1.6 0-2.4M9.5 8.6c.6-.8.6-1.6 0-2.4M12.5 8.6c.6-.8.6-1.6 0-2.4" /></>,
  rau: <><path d="M12 20.5V10.5" /><path d="M12 14.2c-4.2 0-6.8-2.6-6.8-6.8 4.2 0 6.8 2.6 6.8 6.8z" /><path d="M12 11.8c0-3.8 2.4-6.3 6.8-6.3 0 3.8-2.6 6.3-6.8 6.3z" /></>,
  canh: <><path d="M3.5 11h17c0 4.6-3.8 8.3-8.5 8.3s-8.5-3.7-8.5-8.3z" /><path d="M9.5 20h5" /><path d="M15.6 11l4-6.4" /><path d="M8 8c.7-.9.7-1.9 0-2.8M11.5 8c.7-.9.7-1.9 0-2.8" /></>,
};

export const ICON_NAMES = Object.keys(PATHS);

export function Icon({ name, size = 22, strokeWidth = 1.9 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  );
}
