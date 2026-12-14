export function ServiceIcon({ service }: { service: string }) {
  return (
    <svg
      className="service-icon"
      aria-hidden="true"
      viewBox="0 0 56 56"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {service === 'cad-automation' ? (
        <>
          <path d="M6 16 27 4 48 16 27 28ZM6 16v24l21 12V28M27 52l8-4M48 16v11" />
          <path d="m16 10 21 12m-21 0 21-12" strokeWidth="1.4" />
          <g stroke="#ed510d">
            <circle cx="43" cy="39" r="8" />
            <circle cx="43" cy="39" r="3" />
            <path d="M43 28v3m0 16v3m11-11h-3m-16 0h-3m3-8 2.5 2.5m11 11L51 47m0-16-2.5 2.5m-11 11L35 47" />
          </g>
        </>
      ) : service === 'solidcraft' ? (
        <>
          <path d="M4 34 28 21 52 34v6L28 53 4 40ZM4 34l24 13 24-13M28 47v6" />
          <path fill="#fff" d="M14 13 31 4l14 8v19l-17 9-14-8Z" />
          <path d="M14 13l14 8 17-9M28 21v19" />
          <path stroke="#ed510d" fill="#ffece3" d="m14 13 17-9 14 8-17 9Z" />
          <ellipse
            cx="36.5"
            cy="25.5"
            rx="4"
            ry="5.5"
            transform="rotate(25 36.5 25.5)"
          />
        </>
      ) : (
        <>
          <path d="m10 15 13 9m10 0 13-9M10 41l13-9m10 0 13 9M28 9v10m0 18v10" />
          {[
            [8, 13],
            [48, 13],
            [8, 43],
            [48, 43],
            [28, 6],
            [28, 50],
          ].map(([cx, cy]) => (
            <circle key={cx + '-' + cy} fill="white" cx={cx} cy={cy} r="4" />
          ))}
          <path
            stroke="#ed510d"
            d="M28 17c1.5 7.5 3.5 9.5 11 11-7.5 1.5-9.5 3.5-11 11-1.5-7.5-3.5-9.5-11-11 7.5-1.5 9.5-3.5 11-11Z"
          />
        </>
      )}
    </svg>
  )
}
