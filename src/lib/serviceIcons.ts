// Line icons, one for each service. A service added later gets the carton.
export const carton = '<path d="M12 3 4 7v10l8 4 8-4V7zM4 7l8 4 8-4M12 11v10M8 5l8 4"/>';
export const icons: Record<string, string> = {
  'home-shifting': '<path d="M3 11 12 4l9 7M5 10v10h14V10M10 20v-6h4v6"/>',
  'local-shifting': '<path d="M2 6h12v10H2zM14 10h4l4 4v2h-8"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/>',
  'domestic-relocation': '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  'office-relocation': '<path d="M4 21V4h10v17M14 9h6v12M2 21h20M7 8h4M7 12h4M7 16h4M17 13v.01M17 17v.01"/>',
  'car-transportation': '<path d="M4 16v-4l2-5h12l2 5v4zM4 12h16M7 16v2M17 16v2M7.5 14h.01M16.5 14h.01"/>',
  'bike-transportation': '<circle cx="5.5" cy="16" r="3.5"/><circle cx="18.5" cy="16" r="3.5"/><path d="M5.5 16 10 9h5l3.5 7M9 9H7M15 9l-1-3h3M10 9l3 7H5.5"/>',
  'warehouse-and-storage': '<path d="M3 21V9l9-5 9 5v12M7 21v-8h10v8M7 17h10"/>',
};
