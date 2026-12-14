import Image from 'next/image'
import Link from 'next/link'
import mark from '@/images/aboni-logo.svg'

export function Brand() {
  return (
    <Link className="brand" href="/" aria-label="Aboni Tech home">
      <Image src={mark} alt="" width={38} height={43} priority />
      Aboni Tech
    </Link>
  )
}

export function Arrow({
  direction = 'right',
}: {
  direction?: 'right' | 'out' | 'down'
}) {
  return (
    <svg
      className={'arrow ' + direction}
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M3 12h17m-7-7 7 7-7 7" />
    </svg>
  )
}
