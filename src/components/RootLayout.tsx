import { Navigation } from './Navigation'
import { Footer } from './Footer'
import { Brand } from './Brand'

export function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="mast">
        <div className="wrap mast-inner">
          <Brand />
          <Navigation />
        </div>
      </header>
      <main id="main" className="flex-auto">
        {children}
      </main>
      <Footer />
    </>
  )
}
