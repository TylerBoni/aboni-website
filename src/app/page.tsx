import Image from 'next/image'
import Link from 'next/link'
import { Assembly } from '@/components/Assembly'
import { Arrow } from '@/components/Brand'
import { ServiceList } from '@/components/ServiceList'
import { Configurator } from '@/components/Configurator'
import maxcess from '@/images/clients/maxcess-logo.png'

export default function Home() {
  return (
    <>
      <section className="paper">
        <div className="wrap hero">
          <div className="pitch">
            <p className="eyebrow">Engineering automation</p>
            <h1>
              Automate your
              <br />
              CAD workflow<span>.</span>
            </h1>
            <p className="lead">
              We help manufacturers turn order specs into 3D models, production
              drawings, and bills of materials with custom CAD tools and AI.
            </p>
            <div className="actions">
              <Link href="/contact" className="action orange">
                Discuss your project <Arrow direction="out" />
              </Link>
              <a href="#demo" className="action secondary">
                See how it works <Arrow direction="down" />
              </a>
            </div>
          </div>
          <Assembly />
        </div>
      </section>
      <ServiceList />
      <Configurator />
      <figure className="wrap quote">
        <Image src={maxcess} alt="Maxcess" unoptimized />
        <blockquote>
          “Their attention to detail has helped my group in creating, debugging
          and producing a quality ETO product for Tidland.”
        </blockquote>
      </figure>
      <section className="closing">
        <div className="wrap">
          <h2>What does your team draw over and over?</h2>
          <Link className="action orange" href="/contact">
            Start a project <Arrow direction="out" />
          </Link>
        </div>
      </section>
    </>
  )
}
