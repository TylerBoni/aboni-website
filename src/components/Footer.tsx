import Link from 'next/link'
import { Brand } from './Brand'
import Newsletter from './Newsletter'
import { SocialMedia } from './SocialMedia'

export function Footer() {
  return (
    <footer className="site-foot">
      <div className="wrap">
        <div className="foot-top">
          <div>
            <Brand />
            <p>Vancouver, Washington</p>
            <SocialMedia className="mt-6" />
          </div>
          <nav aria-label="Footer">
            <Link href="/cad-automation">CAD automation</Link>
            <Link href="/solidcraft">SolidCraft</Link>
            <Link href="/ai-mcp">AI &amp; MCP</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <Newsletter />
        </div>
        <div className="copyright">
          © {new Date().getFullYear()} Aboni Tech, LLC{' '}
          <a href="#main">Back to top ↑</a>
        </div>
      </div>
    </footer>
  )
}
