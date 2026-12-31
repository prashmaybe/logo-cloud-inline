import React from 'react';
import '../html/logo-cloud-inline.css';

export interface InlineLogoItem {
  name: string;
  icon: string;
  weight?: string;
}

export interface LogoCloudInlineProps {
  title?: string;
  subtitle?: string;
  onLogoClick?: (name: string) => void;
  className?: string;
}

const ROW_ONE: InlineLogoItem[] = [
  { name: 'Google', icon: 'hi-google', weight: 'fw-semibold' },
  { name: 'Apple', icon: 'hi-apple', weight: 'fw-semibold' },
  { name: 'GitHub', icon: 'hi-github', weight: 'fw-bold' },
  { name: 'Stripe', icon: 'hi-stripe', weight: 'fw-bold' },
  { name: 'PayPal', icon: 'hi-paypal', weight: 'fw-bold' },
  { name: 'LinkedIn', icon: 'hi-linkedin', weight: 'fw-semibold' },
];

const ROW_TWO: InlineLogoItem[] = [
  { name: 'Meta', icon: 'hi-facebook', weight: 'fw-bold' },
  { name: 'Instagram', icon: 'hi-instagram', weight: 'fw-semibold' },
  { name: 'YouTube', icon: 'hi-youtube', weight: 'fw-bold' },
  { name: 'X', icon: 'hi-twitter-x', weight: 'fw-semibold' },
  { name: 'WhatsApp', icon: 'hi-whatsapp', weight: 'fw-semibold' },
  { name: 'Telegram', icon: 'hi-telegram', weight: 'fw-semibold' },
];

export function LogoCloudInline({
  title = "Powering the world's best product teams.",
  subtitle = 'From next-gen startups to established enterprises.',
  onLogoClick,
  className = '',
}: LogoCloudInlineProps) {
  return (
    <section
      className={`boodoo-logo-inline py-3 d-flex flex-column gap-1 ${className}`.trim()}
      aria-label={title}
    >
      <div className="container text-center">
        <p className="fs-xl text-white fw-medium mb-0"><span>{title}</span></p>
        <p className="fs-md text-muted mb-0"><span>{subtitle}</span></p>
      </div>

      <div className="d-flex flex-column gap-1">
        <div className="boodoo-logo-inline__viewport">
          <div className="boodoo-logo-inline__track">
            {[...ROW_ONE, ...ROW_ONE].map((logo, idx) => (
              <span
                key={`${logo.name}-${idx}`}
                className={`boodoo-logo-inline__item d-inline-flex align-items-center gap-0.5 fs-xl ${logo.weight ?? 'fw-semibold'}`}
                aria-hidden={idx >= ROW_ONE.length}
                onClick={() => onLogoClick?.(logo.name)}
              >
                <i className={logo.icon} aria-hidden="true" />
                <span>{logo.name}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="boodoo-logo-inline__viewport">
          <div className="boodoo-logo-inline__track boodoo-logo-inline__track--reverse">
            {[...ROW_TWO, ...ROW_TWO].map((logo, idx) => (
              <span
                key={`${logo.name}-${idx}`}
                className={`boodoo-logo-inline__item d-inline-flex align-items-center gap-0.5 fs-xl ${logo.weight ?? 'fw-semibold'}`}
                aria-hidden={idx >= ROW_TWO.length}
                onClick={() => onLogoClick?.(logo.name)}
              >
                <i className={logo.icon} aria-hidden="true" />
                <span>{logo.name}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default LogoCloudInline;
