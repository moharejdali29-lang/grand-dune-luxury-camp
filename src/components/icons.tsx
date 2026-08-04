import type { SVGProps } from "react";

export type IconName = "arrow" | "bed" | "calendar" | "check" | "chevron" | "compass" | "mail" | "map" | "menu" | "phone" | "pin" | "quote" | "send" | "spark" | "star" | "sun" | "utensils" | "wind" | "x" | "whatsapp";

export function Icon({ name, size = 20, strokeWidth = 1.5, ...props }: SVGProps<SVGSVGElement> & { name: IconName; size?: number; strokeWidth?: number }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true, ...props };
  switch (name) {
    case "arrow": return <svg {...common}><path d="M5 12h13" /><path d="m13 6 6 6-6 6" /></svg>;
    case "bed": return <svg {...common}><path d="M3 19v-8" /><path d="M3 15h18" /><path d="M21 19v-6a3 3 0 0 0-3-3H7a4 4 0 0 0-4 4" /><path d="M7 10V7a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v3" /></svg>;
    case "calendar": return <svg {...common}><rect x="3" y="4" width="18" height="17" rx="2" /><path d="M16 2v4M8 2v4M3 9h18" /></svg>;
    case "check": return <svg {...common}><path d="m5 12 4 4L19 6" /></svg>;
    case "chevron": return <svg {...common}><path d="m6 9 6 6 6-6" /></svg>;
    case "compass": return <svg {...common}><circle cx="12" cy="12" r="9" /><path d="m15.2 8.8-2 4.4-4.4 2 2-4.4 4.4-2Z" /></svg>;
    case "mail": return <svg {...common}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>;
    case "map": return <svg {...common}><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z" /><path d="M9 3v15M15 6v15" /></svg>;
    case "menu": return <svg {...common}><path d="M4 6h16M4 12h16M4 18h16" /></svg>;
    case "phone": return <svg {...common}><path d="M21 16.5v2.2a1.5 1.5 0 0 1-1.6 1.5 16.6 16.6 0 0 1-7.2-2.6 16.4 16.4 0 0 1-5.4-5.4 16.6 16.6 0 0 1-2.6-7.2A1.5 1.5 0 0 1 5.7 3h2.2a1.5 1.5 0 0 1 1.5 1.3c.1.9.3 1.8.6 2.6a1.5 1.5 0 0 1-.3 1.6L8.8 9.4a13 13 0 0 0 5.8 5.8l.9-.9a1.5 1.5 0 0 1 1.6-.3c.8.3 1.7.5 2.6.6a1.5 1.5 0 0 1 1.3 1.5Z" /></svg>;
    case "pin": return <svg {...common}><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>;
    case "quote": return <svg {...common}><path d="M9 11H5a2 2 0 0 0-2 2v4h6v-6Zm12 0h-4a2 2 0 0 0-2 2v4h6v-6Z" /><path d="M9 11c0-3 1-5 3-6M21 11c0-3 1-5 3-6" /></svg>;
    case "send": return <svg {...common}><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></svg>;
    case "spark": return <svg {...common}><path d="m12 3-1.5 5.5L5 10l5.5 1.5L12 17l1.5-5.5L19 10l-5.5-1.5L12 3Z" /><path d="m19 16-.7 2.3L16 19l2.3.7L19 22l.7-2.3L22 19l-2.3-.7L19 16Z" /></svg>;
    case "star": return <svg {...common}><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3Z" /></svg>;
    case "sun": return <svg {...common}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>;
    case "utensils": return <svg {...common}><path d="M7 3v7a3 3 0 0 0 3 3V3M7 7h3M10 13v8M17 3v18M17 3c2 2 3 4.5 3 7h-3" /></svg>;
    case "wind": return <svg {...common}><path d="M3 8h12a3 3 0 1 0-3-3M3 12h16a2 2 0 1 1-2 2M3 16h10a3 3 0 1 1-3 3" /></svg>;
    case "whatsapp": return <svg {...common}><path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.6A8.5 8.5 0 1 1 20.5 11.5Z" /><path d="M8.5 8.1c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.7c.1.3.1.5-.1.7l-.5.6a6.4 6.4 0 0 0 2.9 2.9l.6-.5c.2-.2.4-.2.7-.1l1.7.7c.3.1.4.3.4.5v.5c0 .3 0 .5-.4.7-.4.3-1.4.6-2.7.1a9.1 9.1 0 0 1-5-5c-.5-1.3-.2-2.3.1-2.7Z" /></svg>;
    case "x": return <svg {...common}><path d="M6 6l12 12M18 6 6 18" /></svg>;
  }
}
