const icons = {
  chevron: {
    viewBox: "0 0 12 8",
    width: 12,
    height: 8,
    shape: <path d="M1 1.5l5 5 5-5" />,
  },
  check: {
    viewBox: "0 0 16 16",
    width: 14,
    height: 14,
    shape: <path d="M3 8.5l3.2 3.2L13 4.5" />,
  },
  calendar: {
    viewBox: "0 0 16 16",
    width: 16,
    height: 16,
    shape: (
      <>
        <rect
          x="1.75"
          y="2.75"
          width="12.5"
          height="11.5"
          rx="1.5"
        />
        <path d="M1.75 6.5h12.5M5 1.25v3M11 1.25v3" />
      </>
    ),
  },
}

type QuoteFormIconProps = {
  name: keyof typeof icons
  className?: string
}

export const QuoteFormIcon = ({ name, className }: QuoteFormIconProps) => {
  const { viewBox, width, height, shape } = icons[name]

  return (
    <svg
      viewBox={viewBox}
      width={width}
      height={height}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {shape}
    </svg>
  )
}
