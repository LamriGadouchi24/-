import { useState } from 'react';

/**
 * Official payment gateway brand logos using the user-supplied high-resolution
 * local assets with crisp vector SVG fallbacks so images never break.
 */

export const PAYMENT_LOGO_PATHS = {
  visa: '/assets/aistudio/images_3724a3f6.png',
  edahabia: '/assets/aistudio/logo_cib_8dd8170d.jpg',
  djezzy_cash: '/assets/aistudio/1_a198a2df.png',
} as const;

export function VisaBrandLogo({ className = 'h-7 w-auto' }: { className?: string }) {
  const [failed, setFailed] = useState(false);

  if (!failed) {
    return (
      <img
        src={PAYMENT_LOGO_PATHS.visa}
        alt="Visa"
        onError={() => setFailed(true)}
        className={`${className} object-contain rounded-[4px]`}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 96 32"
      role="img"
      aria-label="Visa"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="96" height="32" rx="6" fill="#1434CB" />
      <text
        x="48"
        y="22.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Inter, Arial, Helvetica, sans-serif"
        fontWeight="900"
        fontStyle="italic"
        fontSize="18"
        letterSpacing="1.6"
      >
        VISA
      </text>
    </svg>
  );
}

export function EdahabiaBrandLogo({ className = 'h-7 w-auto' }: { className?: string }) {
  const [failed, setFailed] = useState(false);

  if (!failed) {
    return (
      <img
        src={PAYMENT_LOGO_PATHS.edahabia}
        alt="CIB / Algérie Poste Edahabia"
        onError={() => setFailed(true)}
        className={`${className} object-contain rounded-[4px] bg-white`}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 112 32"
      role="img"
      aria-label="Algérie Poste Edahabia"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="112" height="32" rx="6" fill="#0B3B8C" />
      <text
        x="56"
        y="15"
        textAnchor="middle"
        fill="#FDE047"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="800"
        fontSize="10"
      >
        EDAHABIA
      </text>
      <text
        x="56"
        y="25"
        textAnchor="middle"
        fill="#E2E8F0"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="600"
        fontSize="6.5"
      >
        ALGÉRIE POSTE
      </text>
    </svg>
  );
}

export function DjezzyCashBrandLogo({ className = 'h-7 w-auto' }: { className?: string }) {
  const [failed, setFailed] = useState(false);

  if (!failed) {
    return (
      <img
        src={PAYMENT_LOGO_PATHS.djezzy_cash}
        alt="Djezzy Cash"
        onError={() => setFailed(true)}
        className={`${className} object-contain rounded-[4px]`}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 112 32"
      role="img"
      aria-label="Djezzy Cash"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="112" height="32" rx="6" fill="#E30613" />
      <text
        x="56"
        y="20.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="11"
      >
        DJEZZY CASH
      </text>
    </svg>
  );
}
