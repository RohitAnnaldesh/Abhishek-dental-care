import type { SVGProps } from 'react';

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'width' | 'height'> {
  size?: number;
  className?: string;
}

const baseProps = (size: number, className?: string) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true as const,
  className,
});

export function ToothEmblemIcon({ size = 24, className, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size, className)} {...rest}>
      <path d="M12 4.5c-2.2 0-3.1 1-4.3 1-1.9 0-3.4 1.6-3.4 4.1 0 3.1 1.3 5.9 2.2 9 .35 1.15.95 1.9 1.75 1.9.9 0 1.35-1 1.9-2.85.38-1.3.92-2.05 1.85-2.05s1.47.75 1.85 2.05c.55 1.85 1 2.85 1.9 2.85.8 0 1.4-.75 1.75-1.9.9-3.1 2.2-5.9 2.2-9 0-2.5-1.5-4.1-3.4-4.1-1.2 0-2.1-1-4.3-1Z" />
      <path d="M9.5 9.2c.65-.45 1.5-.7 2.5-.7s1.85.25 2.5.7" strokeOpacity="0.65" />
    </svg>
  );
}

export function PhoneIcon({ size = 20, className, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size, className)} {...rest}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}

export function WhatsAppIcon({ size = 20, className, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size, className)} {...rest}>
      <path d="M20.5 11.8A8.5 8.5 0 0 1 7.8 19.2L3.5 20.5l1.35-4.15A8.5 8.5 0 1 1 20.5 11.8Z" />
      <path d="M9.3 8.9c.2-.3.5-.3.7-.1l1.1 1.3c.15.2.15.45 0 .65l-.5.6a6.4 6.4 0 0 0 2.9 2.9l.6-.5c.2-.15.45-.15.65 0l1.3 1.1c.2.2.2.5-.1.7-.7.55-1.7.7-2.65.3-1.95-.8-3.75-2.6-4.55-4.55-.4-.95-.25-1.95.45-2.4Z" />
    </svg>
  );
}

export function CalendarIcon({ size = 20, className, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size, className)} {...rest}>
      <rect x="3" y="4.5" width="18" height="16.5" rx="2" />
      <path d="M16 2.5v4" />
      <path d="M8 2.5v4" />
      <path d="M3 9.5h18" />
    </svg>
  );
}

export function MapPinIcon({ size = 20, className, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size, className)} {...rest}>
      <path d="M12 21.5s7-5.7 7-11.25a7 7 0 1 0-14 0C5 15.8 12 21.5 12 21.5Z" />
      <circle cx="12" cy="10.25" r="2.5" />
    </svg>
  );
}

export function ClockIcon({ size = 20, className, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size, className)} {...rest}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.2 2" />
    </svg>
  );
}

export function CheckIcon({ size = 20, className, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size, className)} {...rest}>
      <path d="M5 12.5 9.5 17 19 7.5" />
    </svg>
  );
}

export function ArrowRightIcon({ size = 20, className, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size, className)} {...rest}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function ArrowDownIcon({ size = 20, className, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size, className)} {...rest}>
      <path d="M12 5v14" />
      <path d="m6 13 6 6 6-6" />
    </svg>
  );
}

export function ChevronLeftIcon({ size = 20, className, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size, className)} {...rest}>
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

export function ChevronRightIcon({ size = 20, className, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size, className)} {...rest}>
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

export function MenuIcon({ size = 22, className, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size, className)} {...rest}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </svg>
  );
}

export function CloseIcon({ size = 22, className, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size, className)} {...rest}>
      <path d="M6 6 18 18" />
      <path d="M18 6 6 18" />
    </svg>
  );
}

export function ShieldIcon({ size = 20, className, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size, className)} {...rest}>
      <path d="M12 3 5 6v6c0 4.6 3 7.9 7 9 4-1.1 7-4.4 7-9V6l-7-3Z" />
      <path d="m9.2 12.2 1.9 1.9 3.8-4" />
    </svg>
  );
}

export function SparkleIcon({ size = 20, className, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size, className)} {...rest}>
      <path d="M12 3 14.2 9.8 21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3Z" />
    </svg>
  );
}

export function QuoteIcon({ size = 24, className, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size, className)} {...rest}>
      <path d="M10 11H6.5a2 2 0 0 1-2-2V7.5a2 2 0 0 1 2-2H10V11Zm0 0c0 3.5-1.5 5.6-4.5 6.8" />
      <path d="M19.5 11H16a2 2 0 0 1-2-2V7.5a2 2 0 0 1 2-2h3.5V11Zm0 0c0 3.5-1.5 5.6-4.5 6.8" />
    </svg>
  );
}

export function ExternalLinkIcon({ size = 18, className, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size, className)} {...rest}>
      <path d="M14 4h6v6" />
      <path d="M10 14 20 4" />
      <path d="M19 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5" />
    </svg>
  );
}

export function InstagramIcon({ size = 20, className, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size, className)} {...rest}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon({ size = 20, className, ...rest }: IconProps) {
  return (
    <svg {...baseProps(size, className)} {...rest}>
      <path d="M14.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.6 1.6-1.6h1.5V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.4H8.8v3h2.7V21h3Z" />
    </svg>
  );
}
