import type { IconName } from '@/content/site';

/** Consistent 32px line icons: 1.6 stroke, round caps, drawn on a 32 grid. */
const paths: Record<IconName, React.ReactNode> = {
  ship: (
    <>
      <path d="M4 19h24l-3.2 6.2a2 2 0 0 1-1.8 1.1H9a2 2 0 0 1-1.8-1.1L4 19Z" />
      <path d="M8 19v-5h7v5M15 14v-4h7v9M22 19v-3h3" />
      <path d="M11 10V6h4" />
    </>
  ),
  plane: (
    <>
      <path d="M27.5 5.2c.9.9.4 3-1.3 4.6l-4 3.9 2.6 10.6-2.2 2.2-5-8.6-4.2 4.1.6 3.8-1.8 1.8-2.2-4.5-4.5-2.2 1.8-1.8 3.8.6 4.1-4.2-8.6-5 2.2-2.2 10.6 2.6 3.9-4c1.6-1.7 3.7-2.2 4.6-1.3Z" />
    </>
  ),
  documents: (
    <>
      <path d="M10 8V5.5A1.5 1.5 0 0 1 11.5 4H21l6 6v14.5a1.5 1.5 0 0 1-1.5 1.5H24" />
      <path d="M21 4v6h6" />
      <rect x="5" y="9" width="16" height="19" rx="1.5" />
      <path d="M9 15h8M9 19h8M9 23h4.5" />
    </>
  ),
  truck: (
    <>
      <rect x="3" y="8" width="17" height="13" rx="1" />
      <path d="M20 12h4.6a1.5 1.5 0 0 1 1.3.8L29 18.5V21a1 1 0 0 1-1 1h-8" />
      <path d="M20 18h9" />
      <circle cx="9" cy="23.5" r="2.5" />
      <circle cx="24" cy="23.5" r="2.5" />
      <path d="M8 8v13M13 8v13" />
    </>
  ),
  warehouse: (
    <>
      <path d="M3 12 16 5l13 7v15H3V12Z" />
      <path d="M8 27V16h16v11" />
      <path d="M8 20.5h16" />
      <path d="M12 16v4.5M19 20.5V27" />
    </>
  ),
  garment: (
    <>
      <path d="M12 5 6 8 3 14l4 2 1.5-3V27h15V13l1.5 3 4-2-3-6-6-3c0 2.2-1.8 4-4 4s-4-1.8-4-4Z" />
    </>
  ),
  food: (
    <>
      <path d="M9 11h14v14a2 2 0 0 1-2 2H11a2 2 0 0 1-2-2V11Z" />
      <path d="M8 7h16v4H8z" />
      <path d="M13 16h6M13 20h6" />
    </>
  ),
  leaf: (
    <>
      <path d="M7 25c-1-9 4.5-17 19-18 .5 12-6.5 18-14.5 17.5" />
      <path d="M5 27c3.5-5 8-9 13-12" />
    </>
  ),
  retail: (
    <>
      <path d="M6 10h20l-1.4 15.7a1.5 1.5 0 0 1-1.5 1.3H8.9a1.5 1.5 0 0 1-1.5-1.3L6 10Z" />
      <path d="M11.5 13V8.5a4.5 4.5 0 0 1 9 0V13" />
    </>
  ),
  machinery: (
    <>
      <path d="M3 27V14l7 4v-4l7 4v-4l7 4V6h5v21H3Z" />
      <path d="M8 22h3M14 22h3M20 22h3" />
    </>
  ),
  gear: (
    <>
      <circle cx="16" cy="16" r="4" />
      <path d="M14 4h4l.7 3.3 2.4 1 2.8-1.8 2.8 2.8-1.8 2.8 1 2.4L29 14v4l-3.3.7-1 2.4 1.8 2.8-2.8 2.8-2.8-1.8-2.4 1L18 29h-4l-.7-3.3-2.4-1-2.8 1.8-2.8-2.8 1.8-2.8-1-2.4L3 18v-4l3.3-.7 1-2.4-1.8-2.8 2.8-2.8 2.8 1.8 2.4-1L14 4Z" />
    </>
  ),
};

export function Icon({ name, className = 'h-8 w-8' }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {paths[name]}
    </svg>
  );
}

export function ArrowIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" focusable="false">
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}
