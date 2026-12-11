import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: false,
} as const;

export function PhoneIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M6.6 3.5h3l1.6 4-2.1 1.5a12.5 12.5 0 0 0 5.9 5.9L16.5 13l4 1.6v3a2 2 0 0 1-2.2 2C10.6 19 5 13.4 4.6 5.7a2 2 0 0 1 2-2.2z" />
    </svg>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.6 7.2 7.3 5.1a2 2 0 0 0 2.2 0l7.3-5.1" />
    </svg>
  );
}

export function MapPinIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 21c4-4.4 6-7.7 6-10.5a6 6 0 1 0-12 0C6 13.3 8 16.6 12 21z" />
      <circle cx="12" cy="10.4" r="2.3" />
    </svg>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 1.8" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4.5 12.5 9.5 17.5 19.5 6.5" />
    </svg>
  );
}

export function ArrowLeftIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M20 12H4.5" />
      <path d="M10.5 5.5 4 12l6.5 6.5" />
    </svg>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 12h15.5" />
      <path d="M13.5 5.5 20 12l-6.5 6.5" />
    </svg>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="m6 9.5 6 6 6-6" />
    </svg>
  );
}

export function ChevronLeftIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M14.5 5.5 8 12l6.5 6.5" />
    </svg>
  );
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M9.5 5.5 16 12l-6.5 6.5" />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function XIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function SendIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M21 3 10.4 13.6" />
      <path d="M21 3l-6.8 18-3.8-7.4L3 9.8 21 3z" />
    </svg>
  );
}

export function StarFilledIcon(props: IconProps) {
  return (
    <svg {...base} fill="currentColor" stroke="none" {...props}>
      <path d="M12 3.4l2.6 5.2 5.7.8-4.2 4 1 5.7L12 16.3 6.9 19.1l1-5.7-4.2-4 5.7-.8L12 3.4z" />
    </svg>
  );
}

export function QuoteIcon(props: IconProps) {
  return (
    <svg {...base} fill="currentColor" stroke="none" {...props}>
      <path d="M4.5 17.5v-5.2C4.5 8.4 6.6 5.9 10.3 5l.9 1.8C8.8 7.7 7.6 9.2 7.4 11.1h2.9v6.4H4.5zm11 0v-5.2c0-3.9 2.1-6.4 5.8-7.3l.9 1.8c-2.4.9-3.6 2.4-3.8 4.3h2.9v6.4h-5.8z" />
    </svg>
  );
}

export function ShieldCheckIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3l7 2.8v5.6c0 4.4-3 7.5-7 9-4-1.5-7-4.6-7-9V5.8L12 3z" />
      <path d="M8.9 11.9l2.2 2.2 4-4.5" />
    </svg>
  );
}

export function ZapIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M13 2.5 4.6 13.6h5.6L9.6 21.5 19.4 10h-5.9L13 2.5z" />
    </svg>
  );
}

export function SnowflakeIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 2.8v18.4M3.9 7.3l16.2 9.4M20.1 7.3 3.9 16.7" />
      <path d="M9.6 4.8 12 7.2l2.4-2.4M9.6 19.2 12 16.8l2.4 2.4" />
      <path d="M4.4 10.7l.4 2.9-2.6 1M19.6 13.3l-.4-2.9 2.6-1" />
    </svg>
  );
}

export function DropletIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3s6 6.3 6 10.4a6 6 0 1 1-12 0C6 9.3 12 3 12 3z" />
      <path d="M9.2 14.2a2.9 2.9 0 0 0 2.2 2.7" />
    </svg>
  );
}

export function RollerIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="4" y="4" width="13" height="5" rx="1.6" />
      <path d="M17 6.5h1.6A1.5 1.5 0 0 1 20.1 8v2a1.5 1.5 0 0 1-1.5 1.5H11a2 2 0 0 0-2 2v1" />
      <rect x="7.4" y="14" width="5.2" height="6.4" rx="1.6" />
    </svg>
  );
}

export function WashingMachineIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="4.5" y="3" width="15" height="18" rx="2.5" />
      <circle cx="12" cy="14" r="4" />
      <path d="M8 6.6h.01M11 6.6h2.2" />
      <path d="M9.7 14a2.3 2.3 0 0 1 2.3-2.3" />
    </svg>
  );
}

export function PlugIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M9 3v4.5M15 3v4.5" />
      <path d="M6.5 7.5h11v3.7a5.5 5.5 0 0 1-11 0V7.5z" />
      <path d="M12 16.7V21" />
    </svg>
  );
}

export function HomeIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 11.5 12 4l8 7.5" />
      <path d="M6 10.2V20h12v-9.8" />
      <path d="M10 20v-5.2h4V20" />
    </svg>
  );
}

/** Home + shield — used for the "comprehensive maintenance" service */
export function HomeShieldIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 11.5 12 4l8 7.5v8a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19.5v-8z" />
      <path d="M12 11.7l3 1.2v2c0 1.8-1.3 3-3 3.6-1.7-.6-3-1.8-3-3.6v-2l3-1.2z" />
    </svg>
  );
}

export function UsersIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3.5 19.6c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5" />
      <path d="M16 5.6a3.2 3.2 0 0 1 0 6.1M17.6 14.9c1.9.7 3.3 2.4 3.8 4.6" />
    </svg>
  );
}

export function AwardIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="9.3" r="5.4" />
      <path d="M8.6 13.9 7.2 21l4.8-2.4L16.8 21l-1.4-7.1" />
    </svg>
  );
}

export function CalendarIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
      <path d="M3.5 9.6h17M8 3v4M16 3v4" />
    </svg>
  );
}

export function AlertTriangleIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 4 2.9 20h18.2L12 4z" />
      <path d="M12 10v4.4M12 17.4h.01" />
    </svg>
  );
}

export function WrenchIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M14.7 6.3a4.6 4.6 0 0 0-6.1 5.9l-4.8 4.8a2 2 0 0 0 2.8 2.8l4.8-4.8a4.6 4.6 0 0 0 5.9-6.1l-2.8 2.8-2.4-.6-.6-2.4 2.8-2.8z" />
    </svg>
  );
}

export function BuildingIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="5" y="3.5" width="14" height="17" rx="1.5" />
      <path d="M9 7.5h2M13 7.5h2M9 11.5h2M13 11.5h2" />
      <path d="M10.4 20.5v-4h3.2v4" />
    </svg>
  );
}

export function SparklesIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M11 3.6 12.6 8 17 9.6 12.6 11.2 11 15.7 9.4 11.2 5 9.6 9.4 8 11 3.6z" />
      <path d="M18.4 14.6l.8 2.1 2.1.8-2.1.8-.8 2.1-.8-2.1-2.1-.8 2.1-.8.8-2.1z" />
    </svg>
  );
}

export function WhatsAppIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3.4a8.6 8.6 0 0 0-7.4 13L3.5 20.5l4.3-1.1A8.6 8.6 0 1 0 12 3.4z" />
      <path d="M9.1 8.9c.3-.7.6-.7.9-.7h.7c.2 0 .5.1.7.6l.8 1.8c.1.3 0 .6-.2.8l-.6.7c-.2.2-.2.4-.1.6.5 1 1.4 1.9 2.4 2.4.2.1.4.1.6-.1l.7-.8c.2-.2.5-.3.8-.2l1.8.8c.4.2.6.4.6.7 0 .9-.6 1.7-1.4 2-.6.2-1.4.3-2.6-.1-1.9-.6-3.9-2.3-5.2-4.2-.6-.9-1-1.9-.9-2.9.1-.8.6-1.5 1.2-1.9z" />
    </svg>
  );
}

export function FacebookIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M14.6 8.9h2.1V6.1h-2.4c-2.2 0-3.7 1.4-3.7 3.7v1.7H8.3v2.8h2.3V21h3.1v-6.7h2.3l.4-2.8h-2.7V10c0-.8.3-1.1 1-1.1z" />
    </svg>
  );
}

export function ClipboardIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M9 4h6a1 1 0 0 1 1 1v1H8V5a1 1 0 0 1 1-1z" />
      <path d="M8 6H6.5A1.5 1.5 0 0 0 5 7.5v11A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5v-11A1.5 1.5 0 0 0 17.5 6H16" />
      <path d="M8.5 11h7M8.5 14.5h7M8.5 18h4" />
    </svg>
  );
}

export function TagIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M3.5 11.2V5.5A2 2 0 0 1 5.5 3.5h5.7a2 2 0 0 1 1.4.6l7.3 7.3a2 2 0 0 1 0 2.8l-5.7 5.7a2 2 0 0 1-2.8 0L4.1 12.6a2 2 0 0 1-.6-1.4z" />
      <circle cx="8.2" cy="8.2" r="1.3" />
    </svg>
  );
}

export function SearchIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20.5 20.5-4.4-4.4" />
    </svg>
  );
}

export function RefrigeratorIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="5" y="2.5" width="14" height="19" rx="2" />
      <line x1="5" y1="9.5" x2="19" y2="9.5" />
      <line x1="8" y1="5.5" x2="8" y2="7.5" />
      <line x1="8" y1="12.5" x2="8" y2="15.5" />
    </svg>
  );
}

export function OvenIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="2" />
      <line x1="3.5" y1="7.5" x2="20.5" y2="7.5" />
      <circle cx="7" cy="5.5" r="0.8" fill="currentColor" />
      <circle cx="12" cy="5.5" r="0.8" fill="currentColor" />
      <circle cx="17" cy="5.5" r="0.8" fill="currentColor" />
      <rect x="6.5" y="10" width="11" height="8" rx="1" />
      <path d="M9 14.5c0-1.5 1.5-2.5 3-2.5s3 1 3 2.5" />
    </svg>
  );
}

export function PipingIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 8h5a3 3 0 0 1 3 3v7a3 3 0 0 0 3 3h5" />
      <path d="M4 14h3a3 3 0 0 0 3-3V7a3 3 0 0 1 3-3h7" />
      <circle cx="4" cy="8" r="1.5" fill="currentColor" />
      <circle cx="4" cy="14" r="1.5" fill="currentColor" />
      <circle cx="20" cy="4" r="1.5" fill="currentColor" />
      <circle cx="20" cy="21" r="1.5" fill="currentColor" />
    </svg>
  );
}

/** Maps service icon keys from content to components. */
export function ServiceIcon({
  name,
  ...props
}: {
  name:
    | "homeShield"
    | "home"
    | "plumbing"
    | "electrical"
    | "ac"
    | "piping"
    | "wrench"
    | "refrigerator"
    | "washer"
    | "oven"
    | "painting"
    | "appliances";
} & IconProps) {
  switch (name) {
    case "homeShield":
      return <HomeShieldIcon {...props} />;
    case "home":
      return <HomeIcon {...props} />;
    case "plumbing":
      return <DropletIcon {...props} />;
    case "electrical":
      return <ZapIcon {...props} />;
    case "ac":
      return <SnowflakeIcon {...props} />;
    case "piping":
      return <PipingIcon {...props} />;
    case "wrench":
      return <WrenchIcon {...props} />;
    case "refrigerator":
      return <RefrigeratorIcon {...props} />;
    case "washer":
      return <WashingMachineIcon {...props} />;
    case "oven":
      return <OvenIcon {...props} />;
    case "painting":
      return <RollerIcon {...props} />;
    case "appliances":
      return <WashingMachineIcon {...props} />;
  }
}
