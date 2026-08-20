import type { ReactNode } from "react";
import type { IconName } from "../data/siteConfig";

/* Iconografía propia de la institución (trazo 1.8, estilo consistente) */
const paths: Record<IconName, ReactNode> = {
  coin: (
    <>
      <ellipse cx="12" cy="6.5" rx="7" ry="3" />
      <path d="M5 6.5v5c0 1.66 3.13 3 7 3s7-1.34 7-3v-5" />
      <path d="M5 11.5v5c0 1.66 3.13 3 7 3s7-1.34 7-3v-5" />
    </>
  ),
  piggy: (
    <>
      <circle cx="11.5" cy="12" r="6.7" />
      <path d="M8.4 6.6 9.8 4.4" />
      <path d="M9 9h4.4" />
      <path d="M18.1 10.6l2.4.9v2.6l-2.1.8" />
      <path d="M8.7 18.4v2.1M14.3 18.4v2.1" />
      <path d="M14.2 11.4h.01" />
    </>
  ),
  calculator: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M8.7 7.2h6.6" />
      <path d="M9 12h.01M12 12h.01M15 12h.01M9 15.3h.01M12 15.3h.01M15 15.3h.01M9 18.4h6" />
    </>
  ),
  phone: (
    <path d="M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.2 1.2.4 2.4.6 3.6.6.6 0 1 .4 1 1V20a1 1 0 0 1-1 1C10.7 21 3 13.3 3 3.9 3 3.4 3.4 3 4 3h3.4c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.2 1.1l-2.2 2.1Z" />
  ),
  pin: (
    <>
      <path d="M12 21.3s-7-5.4-7-11.1a7 7 0 0 1 14 0c0 5.7-7 11.1-7 11.1Z" />
      <circle cx="12" cy="10" r="2.6" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.4V12l3.1 2" />
    </>
  ),
  arrow: (
    <>
      <path d="M4.5 12h15" />
      <path d="m13.5 6 6 6-6 6" />
    </>
  ),
  arrowUpRight: (
    <>
      <path d="M7 17 17 7" />
      <path d="M9 7h8v8" />
    </>
  ),
  home: (
    <>
      <path d="m4 11.3 8-7.3 8 7.3" />
      <path d="M6.3 9.8V20h11.4V9.8" />
      <path d="M10.3 20v-5h3.4v5" />
    </>
  ),
  car: (
    <>
      <path d="M4.5 16.5v-3.4L6.2 8.6A2 2 0 0 1 8.1 7.3h7.8a2 2 0 0 1 1.9 1.3l1.7 4.5v3.4" />
      <path d="M4.5 13h15" />
      <path d="M6.5 16.5v2M17.5 16.5v2" />
      <path d="M8 10.8h.01M16 10.8h.01" />
    </>
  ),
  graduation: (
    <>
      <path d="M3 9.3 12 4.8l9 4.5-9 4.5-9-4.5Z" />
      <path d="M7 11.6V16c0 1.2 2.2 2.6 5 2.6s5-1.4 5-2.6v-4.4" />
      <path d="M21 9.3v5.2" />
    </>
  ),
  briefcase: (
    <>
      <rect x="4" y="7.5" width="16" height="12" rx="2" />
      <path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5" />
      <path d="M4 12.7h16" />
      <path d="M12 11.6v2.2" />
    </>
  ),
  pulse: <path d="M3 12.5h4.2L9.7 6l4.1 12 2.5-5.5H21" />,
  users: (
    <>
      <circle cx="9" cy="8.5" r="3.3" />
      <path d="M3.4 19.6a5.6 5.6 0 0 1 11.2 0" />
      <path d="M15.4 5.7a3.3 3.3 0 0 1 0 5.6" />
      <path d="M16.6 14.4a5.6 5.6 0 0 1 4 5.2" />
    </>
  ),
  shield: (
    <>
      <path d="m12 3 7 2.8v5.5c0 4.6-3 7.6-7 9.2-4-1.6-7-4.6-7-9.2V5.8L12 3Z" />
      <path d="m9 11.6 2.2 2.2 4-4.4" />
    </>
  ),
  book: (
    <>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
    </>
  ),
  scale: (
    <>
      <path d="M12 4v16M8 20h8" />
      <path d="M4.5 7h15" />
      <path d="m6.5 7-3 6.2a3.1 3.1 0 0 0 6 0L6.5 7ZM17.5 7l-3 6.2a3.1 3.1 0 0 0 6 0l-3-6.2Z" />
    </>
  ),
  handHeart: (
    <>
      <path d="M12 4.7c-1.2-2-4.3-1.8-4.9.4-.5 1.8 1.3 3.5 4.9 6 3.6-2.5 5.4-4.2 4.9-6-.6-2.2-3.7-2.4-4.9-.4Z" />
      <path d="M4 15.2c1.5 3.5 4.4 5.8 8 5.8s6.5-2.3 8-5.8" />
    </>
  ),
  eye: (
    <>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  sprout: (
    <>
      <path d="M12 21v-8" />
      <path d="M12 13C12 9.4 9.4 7 5.4 7 5.4 10.6 8 13 12 13Z" />
      <path d="M12 10.2c0-2.9 2.3-5.2 6.6-5.2 0 3.5-2.6 5.7-6.6 5.7" />
    </>
  ),
  doc: (
    <>
      <path d="M14 3H7a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7l-4-4Z" />
      <path d="M14 3v4h4" />
      <path d="M9.5 12.5h5M9.5 16h5" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  menu: <path d="M4 7h16M4 12h16M4 17h10" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  chevron: <path d="m9 6 6 6-6 6" />,
  user: (
    <>
      <circle cx="12" cy="8" r="3.8" />
      <path d="M5 20a7 7 0 0 1 14 0" />
    </>
  ),
  card: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2" />
      <path d="M3 10h18" />
      <path d="M7 14.8h4" />
    </>
  ),
  lock: (
    <>
      <rect x="5.5" y="10.5" width="13" height="9.5" rx="2" />
      <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
      <path d="M12 14.3v2.2" />
    </>
  ),
  mail: (
    <>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="m4 7.5 8 6 8-6" />
    </>
  ),
  directions: <path d="M3 11 21 3l-8 18-2.5-7.5L3 11Z" />,
  chat: <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5c-1.5 0-3-.4-4.2-1.1L3 20l1.1-5.3A8.5 8.5 0 1 1 21 11.5Z" />,
  calendar: (
    <>
      <rect x="4" y="5.5" width="16" height="15" rx="2" />
      <path d="M4 10.5h16" />
      <path d="M8.5 3.5v4M15.5 3.5v4" />
    </>
  ),
  bell: (
    <>
      <path d="M18 9.5a6 6 0 0 0-12 0c0 5-2 6-2 6h16s-2-1-2-6" />
      <path d="M10.2 19a2 2 0 0 0 3.6 0" />
    </>
  ),
};

export function Icon({
  name,
  className = "h-6 w-6",
  strokeWidth = 1.8,
}: {
  name: IconName;
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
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
