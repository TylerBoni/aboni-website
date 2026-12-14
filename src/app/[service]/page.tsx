import { Configurator } from '@/components/Configurator'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { services } from '@/lib/services'
import { ServiceIcon } from '@/components/ServiceIcon'
import { Arrow } from '@/components/Brand'
import { ServiceList } from '@/components/ServiceList'

export const dynamicParams = false
export function generateStaticParams() {
  return services.map((s) => ({ service: s.slug }))
}
type Props = { params: Promise<{ service: string }> }
async function current({ params }: Props) {
  const { service } = await params
  return services.find((s) => s.slug === service) ?? notFound()
}
export async function generateMetadata(props: Props) {
  const s = await current(props)
  const title = s.slug === 'solidcraft' ? 'SolidCraft CAD consulting' : s.title
  return {
    title,
    description: s.intro,
    alternates: { canonical: '/' + s.slug },
    openGraph: { title, description: s.intro, url: '/' + s.slug },
  }
}
export default async function Service(props: Props) {
  const s = await current(props)
  return (
    <>
      <section className="paper">
        <div className="wrap split detail">
          <div>
            <p className="eyebrow">{s.title}</p>
            <h1>{s.headline}</h1>
            <p className="lead">{s.intro}</p>
            <Link className="action orange" href={'/contact?service=' + s.slug}>
              {s.action}
              <Arrow direction="out" />
            </Link>
          </div>
          <aside>
            <ServiceIcon service={s.slug} />
            <h2>Example workflow</h2>
            <p>{s.example}</p>
            <Link
              className="text-link"
              href={s.slug === 'ai-mcp' ? '#demo' : '/#demo'}
            >
              {s.slug === 'ai-mcp'
                ? 'Try the AI simulation'
                : 'Try the plate configurator'}{' '}
              <Arrow />
            </Link>
          </aside>
        </div>
      </section>
      {s.slug === 'ai-mcp' && <Configurator simulate />}
      <div className="wrap split process">
        <h2>How we work</h2>
        <ol>
          {s.stages.map(([title, copy], i) => (
            <li key={title}>
              <span>0{i + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <ServiceList />
    </>
  )
}
