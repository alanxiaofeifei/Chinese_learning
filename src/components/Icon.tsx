const paths = {
  add: "M12 5v14M5 12h14",
  trend: "M3 20h18M6 16v-3m6 3V8m6 8V4",
  lock: "M7 10V7a5 5 0 1 1 10 0v3M5 10h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1M12 14v3",
  people: "M15 20v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1M8.5 4a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7ZM16 4.5a3.5 3.5 0 0 1 0 6.8M18 15a4.5 4.5 0 0 1 4 4.5",
  calendar: "M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM7 3v4m10-4v4M3 10h18M8 14h2m4 0h2m-8 3h2",
  arrow: "M4 12h16m-6-6 6 6-6 6",
  previous: "M20 12H4m6-6-6 6 6 6",
  book: "M12 6C9 3 5 3 2 4v15c3-1 7-1 10 2 3-3 7-3 10-2V4c-3-1-7-1-10 2Zm0 0v15",
  camera: "M4 5h10c1.1 0 2 .9 2 2v10c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V7c0-1.1.9-2 2-2ZM16 10l6-4v12l-6-4",
  check: "m4 12 5 5L20 6",
  close: "M6 6l12 12M18 6 6 18",
  volume: "M11 4 5 9H2v6h3l6 5ZM15 8a6 6 0 0 1 0 8M18 5a10 10 0 0 1 0 14",
  silent: "M11 4 5 9H2v6h3l6 5ZM16 9l6 6m-6 0 6-6",
  collapse: "M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5",
  expand: "M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5",
  note: "M13.5 4.5H5a2 2 0 0 0-2 2V19a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-8M9 15l.7-3.7L19 2l3 3-9.3 9.3Z",
  pause: "M7 5h3v14H7zM14 5h3v14h-3z",
  play: "M7 4v16l13-8Z",
  repeat: "M3.5 12A8.5 8.5 0 1 0 6 6L3 9m0-5v5h5",
  swap: "M3 7h17l-4-4M21 17H4l4 4",
  talk: "M7 19H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-6l-6 3ZM7.5 10h.1M12 10h.1m4.4 0h.1",
};

export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg className="icon" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}
