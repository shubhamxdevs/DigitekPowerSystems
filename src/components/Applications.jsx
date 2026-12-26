import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowUpRight, ArrowRight, MoveUpRight } from 'lucide-react'
import { industries, industryPath, enquiryPath } from '../content'
import { ProductCard } from './ProductCard'
import { Intro, Missing } from './Shared'

export function Applications() {
  const [active, setActive] = useState(industries[0])
  return (
    <section id="solutions" className="bg-night text-white isolate relative overflow-hidden">
      <img
        key={active.id}
        src={active.image}
        alt=""
        loading="lazy"
        className="absolute -z-20 inset-0 photo reveal"
      />
      <div className="absolute -z-10 inset-0 bg-gradient-to-r from-black/95 via-black/60 to-black/10" />
      <div className="absolute -z-10 inset-0 bg-gradient-to-t from-black/95 via-transparent to-black/30" />
      <div className="wrap block-y">
        <p className="eyebrow text-skyline">Industry solutions</p>
        <h2>What needs to stay on?</h2>
        <div
          aria-live="polite"
          key={active.id + '-description'}
          className="max-w-lg mt-24 md:mt-44 mb-11 enter"
        >
          <h3 className="text-3xl md:text-4xl">{active.name}</h3>
          <p className="mt-3 text-white/85 leading-relaxed">{active.focus}</p>
          <Link to={industryPath(active)} className="mt-6 link text-skyline">
            Explore this solution <ArrowUpRight size={18} />
          </Link>
        </div>
        <div
          role="group"
          aria-label="Choose an industry"
          className="flex gap-x-5 flex-wrap justify-start xl:justify-between border-t border-white/30"
        >
          {industries.map((i) => (
            <button
              key={i.id}
              onClick={() => setActive(i)}
              aria-pressed={active === i}
              className="font-medium text-sm md:text-base text-white/80 py-3 md:py-5 border-t-2 border-transparent -mt-px aria-pressed:border-skyline aria-pressed:text-skyline hover:text-skyline"
            >
              {i.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Solutions() {
  return (
    <>
      <Intro label="Industry solutions" title="Power for your workplace">
        Explore the equipment, load and runtime questions for your site.
      </Intro>
      <div className="wrap tiles block-y">
        {industries.map((i) => (
          <Link
            className="group rounded-xl relative overflow-hidden isolate min-h-80 flex flex-col justify-end p-6 text-white"
            key={i.id}
            to={industryPath(i)}
          >
            <img
              className="absolute inset-0 photo -z-20 motion-safe:transition-transform duration-500 group-hover:scale-105"
              src={i.image}
              loading="lazy"
              alt=""
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/45 to-transparent" />
            <h2 className="flex items-center justify-between text-2xl mb-2">
              {i.name} <MoveUpRight className="text-skyline" />
            </h2>
            <p className="text-sm text-white/80">{i.focus}</p>
          </Link>
        ))}
      </div>
    </>
  )
}

export function Solution() {
  const { id } = useParams()
  const i = industries.find((i) => i.id === id)
  if (!i) return <Missing />
  return (
    <>
      <section className="bg-ink text-white grid md:grid-cols-2">
        <div className="pl-[6.5vw] pr-7 block-y self-center">
          <Link className="eyebrow text-skyline" to="/solutions">
            All industries
          </Link>
          <h1 className="display">{i.name}</h1>
          <p className="mt-6 mb-3 font-semibold text-xl">{i.focus}</p>
          <p className="text-white/75 leading-relaxed max-w-xl">{i.text}</p>
          <Link to={enquiryPath({ industry: i.id })} className="btn mt-7">
            Discuss your site <ArrowRight size={17} />
          </Link>
        </div>
        <img src={i.image} className="photo max-md:h-64" alt={i.name} />
      </section>
      <div className="wrap block-y">
        <p className="eyebrow">Product selection</p>
        <h2 className="mb-4">Equipment to consider</h2>
        <p className="txt mb-8">
          Confirm load, compatibility and backup time for your specific site before ordering.
        </p>
        <div className="tiles">
          {i.items.map((item) => (
            <ProductCard item={item} key={item.slug} />
          ))}
        </div>
      </div>
    </>
  )
}
