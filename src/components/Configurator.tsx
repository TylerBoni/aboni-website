'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Arrow } from './Brand'

const examples = [
  {
    request: 'Make the plate 200 mm wide with six holes.',
    width: 200,
    count: 6,
  },
  { request: 'Use eight holes on a 120 mm plate.', width: 120, count: 8 },
  { request: 'Increase the plate width to 300 mm.', width: 300, count: 4 },
]

export function Configurator({ simulate = false }: { simulate?: boolean }) {
  const [selection, setSelection] = useState<number | null>(null)
  const example = selection === null ? null : examples[selection]
  function applyExample(index: number) {
    const { width, count } = examples[index]
    setSelection(index)
    if (width > 220) return
    setWidth(width)
    setCount(count)
  }
  const [width, setWidth] = useState(160)
  const [count, setCount] = useState(4)
  const x = 300 - width * 1.1
  const code = `PL-${width}-80-${count}H`
  return (
    <section id="demo" className={simulate ? 'simulation' : undefined}>
      <div className="wrap split demo">
        <div>
          {simulate ? (
            <div>
              <p className="eyebrow">AI &amp; MCP simulation</p>
              <h2>From a request to a checked drawing.</h2>
              <p className="lead">
                Choose a sample request. This simulation shows how an assistant
                could use CAD tools to update a plate and enforce a 220 mm width
                limit.
              </p>
              <div className="requests">
                {examples.map(({ request }, i) => (
                  <button
                    key={request}
                    type="button"
                    aria-pressed={selection === i}
                    onClick={() => applyExample(i)}
                  >
                    {request}
                    <Arrow />
                  </button>
                ))}
              </div>
              <p className="check-result" role="status">
                {example
                  ? example.width > 220
                    ? 'Change blocked. The requested width exceeds 220 mm. The previous drawing is unchanged.'
                    : `Ready for review. Width is ${width} mm with ${count} holes. Each hole center is 15 mm from the nearest edge.`
                  : 'The starting plate is 160 mm wide with four holes.'}
              </p>
            </div>
          ) : (
            <>
              <p className="eyebrow">Interactive example</p>
              <h2>One change updates the whole order.</h2>
              <p className="lead">
                Try a mounting plate. Change the width or bolt pattern and watch
                the drawing, part number, and hardware list update together.
              </p>
              <label htmlFor="width">
                Plate width <output>{width} mm</output>
              </label>
              <input
                id="width"
                type="range"
                min="100"
                max="220"
                step="10"
                value={width}
                aria-valuetext={width + ' millimeters'}
                onChange={(e) => setWidth(Number(e.target.value))}
              />
              <fieldset>
                <legend>Mounting holes</legend>
                {[4, 6, 8].map((n) => (
                  <button
                    type="button"
                    key={n}
                    onClick={() => setCount(n)}
                    aria-pressed={count === n}
                  >
                    {n}
                  </button>
                ))}
              </fieldset>
              <Link
                className="text-link"
                href="/contact?service=cad-automation"
              >
                Build a configurator for your product <Arrow />
              </Link>
            </>
          )}
        </div>
        <div className="blueprint">
          <div className="sheet">
            <span>Mounting plate</span>
            <span>Units · mm</span>
          </div>
          <svg
            viewBox="-15 0 630 330"
            aria-label={`Plate ${width} by 80 millimeters, ${count} mounting holes`}
            role="img"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <defs>
              <pattern
                id="hatch"
                width="20"
                height="20"
                patternUnits="userSpaceOnUse"
              >
                <path stroke="#ffffff15" d="M20 0H0V20" />
              </pattern>
            </defs>
            <path fill="url(#hatch)" stroke="none" d="M-15 0h630v330H-15z" />
            <rect
              x={x}
              y="90"
              width={width * 2.2}
              height="176"
              rx="10"
              fill="#ffffff0d"
            />
            {Array.from({ length: count }, (_, i) => (
              <g
                key={i}
                transform={`translate(${x + 33 + (Math.floor(i / 2) * (width * 2.2 - 66)) / (count / 2 - 1)} ${i % 2 ? 233 : 123})`}
              >
                <circle r="10" />
                <path strokeWidth="1" d="M-16 0H16M0 -16V16" />
              </g>
            ))}
            <g stroke="#ff8045" strokeWidth="1.3">
              <path
                d={`M${x} 80V36m${width * 2.2} 0v44M${x} 47h${width * 2.2}M${x} 47l10 -4v8Z M${600 - x} 47l-10 -4v8Z`}
              />
              <path
                d={`M${600 - x + 8} 90h35m-35 176h35m-12 0v-176l-4 10h8l-4-10m0 176l-4-10h8Z`}
              />
            </g>
            <g textAnchor="middle" fill="#ff915e" fontSize="20" stroke="none">
              <text x="300" y="35">
                {width}
              </text>
              <text x={600 - x + 47} y="185">
                80
              </text>
            </g>
          </svg>
          <div className="bom" aria-live="polite" aria-atomic="true">
            <div>
              <span>{code}</span>
              <span>1 × plate</span>
            </div>
            <div>
              <span>M8 fasteners</span>
              <span>{count} × bolt + washer</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
