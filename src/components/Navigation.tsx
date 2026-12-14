'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useRef } from 'react'
import { Arrow } from './Brand'

const links = [
  ['Services', '/#services'],
  ['SolidCraft', '/solidcraft'],
  ['AI & MCP', '/ai-mcp'],
  ['Blog', '/blog'],
]

export function Navigation() {
  const [open, setOpen] = useState(false)
  const button = useRef<HTMLButtonElement>(null)
  const path = usePathname()
  return (
    <nav
      aria-label="Main"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          setOpen(false)
          button.current?.focus()
        }
      }}
    >
      <button
        type="button"
        className="menu-btn"
        ref={button}
        aria-controls="menu"
        aria-expanded={open}
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen(!open)}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="24"
          height="24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d={open ? 'M4 4L20 20M4 20L20 4' : 'M1 6H23M1 12H23M1 18H23'} />
        </svg>
      </button>
      <div id="menu" className={open ? 'menu show' : 'menu'}>
        {links.map(([name, href]) => (
          <Link
            key={href}
            aria-current={path === href ? 'page' : undefined}
            href={href}
            onClick={() => setOpen(false)}
          >
            {name}
          </Link>
        ))}
      </div>
      <Link
        href="/contact"
        className="action ink"
        onClick={() => setOpen(false)}
      >
        Start a project <Arrow direction="out" />
      </Link>
    </nav>
  )
}
