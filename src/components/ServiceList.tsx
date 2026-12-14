import Link from 'next/link'
import { services } from '@/lib/services'
import { Arrow } from './Brand'
import { ServiceIcon } from './ServiceIcon'

export function ServiceList() {
  return (
    <section id="services" aria-label="Services">
      <div className="wrap services">
        {services.map((s) => (
          <Link key={s.slug} href={'/' + s.slug}>
            <div>
              <ServiceIcon service={s.slug} />
              <Arrow direction="out" />
            </div>
            <h2>{s.title}</h2>
            <p>{s.summary}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}
