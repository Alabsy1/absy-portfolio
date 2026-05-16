/**
 * AbsyCode SVG Logo — Faithful recreation of the brand icon.
 * A stylized "A" in electric blue with a circuit-node accent on the right stem.
 * Used in both the LogoLoader and the Navbar/Hero.
 */

interface AbsyLogoIconProps {
  size?: number;
  className?: string;
}

export default function AbsyLogoIcon({ size = 48, className = "" }: AbsyLogoIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="logoGrad" x1="10" y1="10" x2="90" y2="90" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1a6fd4" />
          <stop offset="60%" stopColor="#00d4ff" />
          <stop offset="100%" stopColor="#00b8e0" />
        </linearGradient>
        <filter id="logoGlow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Left leg of A */}
      <path
        d="M15 88 L44 14 L50 26 L25 88 Z"
        fill="url(#logoGrad)"
        filter="url(#logoGlow)"
      />

      {/* Right leg of A */}
      <path
        d="M85 88 L56 14 L50 26 L75 88 Z"
        fill="url(#logoGrad)"
        filter="url(#logoGlow)"
        opacity={0.85}
      />

      {/* Crossbar */}
      <path
        d="M31 62 L69 62 L66 72 L34 72 Z"
        fill="url(#logoGrad)"
        opacity={0.9}
      />

      {/* Circuit swoosh — the curved line from lower-left to upper-right */}
      <path
        d="M42 70 Q58 40 72 20"
        stroke="#00d4ff"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
        opacity={0.9}
      />

      {/* Circuit node — top circle */}
      <circle cx="72" cy="20" r="4.5" fill="#00d4ff" />

      {/* Circuit node — right arm dot */}
      <circle cx="82" cy="24" r="3" fill="#00d4ff" opacity={0.8} />

      {/* Connector line to right arm dot */}
      <line
        x1="72"
        y1="20"
        x2="82"
        y2="24"
        stroke="#00d4ff"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity={0.8}
      />

      {/* Small mid node */}
      <circle cx="62" cy="38" r="2.5" fill="#00d4ff" opacity={0.6} />
    </svg>
  );
}
