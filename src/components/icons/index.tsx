/**
 * Centralised SVG icon components.
 * Each icon accepts standard SVG props so callers control sizing & colour
 * via className (e.g. "w-7 h-7 text-white").
 */

import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const BASE_SVG_PROPS = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
} satisfies Partial<IconProps>;

export function ShieldCheckIcon(props: IconProps) {
  return (
    <svg {...BASE_SVG_PROPS} {...props}>
      <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

export function BuildingIcon(props: IconProps) {
  return (
    <svg {...BASE_SVG_PROPS} {...props}>
      <path d="M4 21V5l8-2v18" />
      <path d="M12 9h8v12" />
      <path d="M8 8h1M8 12h1M8 16h1M15 13h1M15 17h1" />
    </svg>
  );
}

export function CertificateIcon(props: IconProps) {
  return (
    <svg {...BASE_SVG_PROPS} {...props}>
      <circle cx="12" cy="9" r="5" />
      <path d="M9 13.5L8 21l4-2 4 2-1-7.5" />
    </svg>
  );
}

export function PersonIcon(props: IconProps) {
  return (
    <svg {...BASE_SVG_PROPS} {...props}>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6" />
    </svg>
  );
}

export function HousekeepingIcon(props: IconProps) {
  return (
    <svg {...BASE_SVG_PROPS} {...props}>
      <path d="M3 18v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7" />
      <path d="M3 15h18" />
      <path d="M7 9V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v2" />
    </svg>
  );
}

export function RestaurantIcon(props: IconProps) {
  return (
    <svg {...BASE_SVG_PROPS} {...props}>
      <path d="M6 3v7a2 2 0 0 0 2 2v9" />
      <path d="M10 3v7" />
      <path d="M17 3c-2 1.5-3 4-3 7h3v11" />
    </svg>
  );
}

export function CoffeeIcon(props: IconProps) {
  return (
    <svg {...BASE_SVG_PROPS} {...props}>
      <path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" />
      <path d="M16 10h2a2.5 2.5 0 0 1 0 5h-2" />
      <path d="M8 3v2M12 3v2" />
    </svg>
  );
}

export function ChatIcon(props: IconProps) {
  return (
    <svg {...BASE_SVG_PROPS} {...props}>
      <path d="M4 5h16v11H9l-5 4z" />
    </svg>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <svg {...BASE_SVG_PROPS} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

export function CheckmarkIcon(props: IconProps) {
  return (
    <svg {...BASE_SVG_PROPS} strokeWidth={3} {...props}>
      <path d="M5 12l4 4 10-10" />
    </svg>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <svg {...BASE_SVG_PROPS} {...props}>
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
    </svg>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <svg {...BASE_SVG_PROPS} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}

export function MapPinIcon(props: IconProps) {
  return (
    <svg {...BASE_SVG_PROPS} {...props}>
      <path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function BookIcon(props: IconProps) {
  return (
    <svg {...BASE_SVG_PROPS} {...props}>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  );
}

export function ShirtIcon(props: IconProps) {
  return (
    <svg {...BASE_SVG_PROPS} {...props}>
      <path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.57a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.57a2 2 0 0 0-1.34-2.23z" />
    </svg>
  );
}

export function ToolsIcon(props: IconProps) {
  return (
    <svg {...BASE_SVG_PROPS} {...props}>
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  );
}

export function MapIcon(props: IconProps) {
  return (
    <svg {...BASE_SVG_PROPS} {...props}>
      <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
      <line x1="9" y1="3" x2="9" y2="18" />
      <line x1="15" y1="6" x2="15" y2="21" />
    </svg>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <svg {...BASE_SVG_PROPS} {...props}>
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

export function CalendarIcon(props: IconProps) {
  return (
    <svg {...BASE_SVG_PROPS} {...props}>
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

export function ChefHatIcon(props: IconProps) {
  return (
    <svg {...BASE_SVG_PROPS} {...props}>
      <path d="M6 13.8a4 4 0 0 1-2-3.4 4 4 0 0 1 4-4 4 4 0 0 1 8 0 4 4 0 0 1 4 4 4 4 0 0 1-2 3.4" />
      <path d="M6 14v4a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-4" />
      <line x1="9" y1="17" x2="15" y2="17" />
    </svg>
  );
}

export function PlayIcon(props: IconProps) {
  return (
    <svg {...BASE_SVG_PROPS} {...props} fill="currentColor">
      <polygon points="5 3 19 12 5 21 5 3" stroke="none" />
    </svg>
  );
}

export function VideoIcon(props: IconProps) {
  return (
    <svg {...BASE_SVG_PROPS} {...props}>
      <polygon points="23 7 16 12 23 17 23 7" />
      <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
    </svg>
  );
}

export function TikTokIcon(props: IconProps) {
  return (
    <svg {...BASE_SVG_PROPS} fill="currentColor" stroke="none" {...props}>
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
  );
}

export function InstagramIcon(props: IconProps) {
  return (
    <svg {...BASE_SVG_PROPS} {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1.25" fill="currentColor" stroke="none" />
    </svg>
  );
}
