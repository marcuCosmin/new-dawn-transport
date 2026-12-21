import { brandColors } from "@/globals/globals.const"

type SunMarkProps = {
  gradientId: string
  width: number
  className?: string
}

export const SunMark = ({ gradientId, width, className }: SunMarkProps) => (
  <svg
    viewBox="0 0 64 44"
    width={width}
    height={(width * 44) / 64}
    aria-hidden="true"
    className={className}
  >
    <defs>
      <linearGradient
        id={gradientId}
        x1="0"
        y1="0"
        x2="1"
        y2="1"
      >
        <stop
          offset="0"
          stopColor={brandColors.sunLight}
        />
        <stop
          offset="1"
          stopColor={brandColors.sunDeep}
        />
      </linearGradient>
    </defs>
    <path
      d="M12 34a20 20 0 0 1 40 0z"
      fill={`url(#${gradientId})`}
    />
    <path
      d="M32 4v5M12.5 12l3.5 3.5M51.5 12L48 15.5M3 26h4.5M56.5 26H61"
      stroke={brandColors.sun}
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    <rect
      x="4"
      y="36"
      width="56"
      height="4.5"
      rx="2.25"
      fill={brandColors.ink}
    />
  </svg>
)
