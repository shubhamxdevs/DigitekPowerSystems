import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, MapPin, Check, Plus } from 'lucide-react'
import { business as b } from '../../config'
import { known } from '../content'
import { Intro } from './Shared'

const visible = (text) => b.showDrafts || known(text)
const clients = b.clients.filter((c) => visible(c.name))
const projects = b.projects.filter((p) => visible(p.name))
const locations = b.locations.filter((l) => visible(l.city))

export function Stats() {
  const stats = b.stats.filter(([, value]) => visible(value))
  if (!stats.length) return null
  return (
    <div className="border-b border-line bg-white">
      <dl className="wrap grid grid-cols-2 md:grid-cols-4 gap-y-7 py-9 md:py-12">
        {stats.map(([label, value]) => (
          <div
            key={label}
            className="md:border-l border-line md:pl-[3vw] first:pl-0 first:border-none"
          >
            <dt className="text-sm text-muted">{label}</dt>
            <dd
              className="mt-1 font-display font-extrabold tracking-tighter text-3xl xl:text-[44px]"
              data-count={value}
            >
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

export function Why() {
  return (
    <section className="bg-fog">
      <div className="wrap block-y grid md:grid-cols-2 items-center gap-10 lg:gap-[7%]">
        <img
          src="/images/engineering.webp"
          alt="Illustrative view of a power electronics assembly"
          className="w-full aspect-[1.22] rounded-xl object-cover"
          loading="lazy"
        />
        <div data-rise="">
          <div className="eyebrow">Why Digitek</div>
          <h2>Start with your equipment.</h2>
          <p className="txt mt-5">
            We build and supply UPS systems for businesses. Whether you’re planning backup for a new
            office or replacing a battery in a single rack, bring us the model, load and runtime you
            have in mind.
          </p>
          <ul className="my-7 grid gap-3">
            {[
              'Compare models side by side',
              'Check replacement and cartridge options',
              'Send your load estimate with a quote request',
            ].map((t) => (
              <li key={t} className="flex gap-3 font-medium text-sm items-center">
                <Check size={18} className="text-brand" />
                {t}
              </li>
            ))}
          </ul>
          <Link to="/company" className="link">
            More about Digitek <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  )
}

export function Work() {
  if (!projects.length && !clients.length) return null
  return (
    <section className="bg-night text-white">
      <div className="wrap block-y">
        {!!clients.length && (
          <>
            <p className="eyebrow text-skyline">Clients</p>
            <div className="overflow-hidden mb-10 border-y border-white/15 py-6">
              <div className="flex w-max logo-row">
                {[0, 1].map((n) => (
                  <div
                    className="flex min-w-[87vw] justify-around items-center"
                    key={n}
                    aria-hidden={n === 1}
                  >
                    {clients.map((c, i) => (
                      <div
                        key={i}
                        className="px-8 font-display font-bold text-2xl tracking-tight text-white/65"
                      >
                        {c.logo ? (
                          <img className="h-12 w-36 object-contain" src={c.logo} alt={c.name} />
                        ) : (
                          c.name
                        )}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
        {!!projects.length && (
          <>
            <h2>Project case studies</h2>
            {projects.map((p, i) => (
              <details key={i} className="mt-6 border-b border-white/15 pb-5">
                <summary className="flex items-center gap-5 cursor-pointer list-none">
                  {p.photo && (
                    <img
                      className="w-28 max-sm:w-20 aspect-video object-cover rounded-md"
                      alt=""
                      src={p.photo}
                    />
                  )}
                  <span className="label text-skyline">0{i + 1}</span>
                  <span className="font-semibold text-xl">{p.name}</span>
                  <span className="text-white/65">{p.city}</span>
                  <Plus className="ml-auto" />
                </summary>
                <dl className="grid md:grid-cols-3 mt-7 gap-8">
                  {['challenge', 'solution', 'result'].map((label) => (
                    <div key={label}>
                      <dt className="label text-skyline mb-3">{label}</dt>
                      <dd>{p[label]}</dd>
                    </div>
                  ))}
                </dl>
              </details>
            ))}
          </>
        )}
      </div>
    </section>
  )
}

export function Company() {
  const [site, setSite] = useState(locations[0])
  const mapped =
    Number.isFinite(site?.lat) &&
    Number.isFinite(site?.lng) &&
    Math.abs(site.lat) < 85 &&
    Math.abs(site.lng) < 180
  const company = [
    ['Established', b.established],
    ['Our history', b.history],
    ['Mission', b.mission],
    ['Facilities', b.infrastructure],
    ['Certifications', b.certifications],
    ['Services', b.services],
  ].filter(([, v]) => visible(v))
  return (
    <>
      <Intro label="Company" title="Digitek Power Systems">
        We build and supply UPS systems for businesses, with batteries, replacement cartridges and
        transfer switches for existing installations.
      </Intro>
      <Stats />
      <div className="wrap block-y grid gap-9 md:grid-cols-2 items-center">
        <img
          className="w-full rounded-xl object-cover"
          src="/images/engineering.webp"
          alt="Illustration of electronics assembly"
        />
        <div>
          <h2 className="mb-6">About Digitek</h2>
          {company.length ? (
            company.map(([k, v]) => (
              <dl className="grid gap-2 border-t border-line py-3" key={k}>
                <dt className="font-semibold">{k}</dt>
                <dd className="txt">{v}</dd>
              </dl>
            ))
          ) : (
            <p className="txt">
              Our catalogue covers business backup equipment from desktop UPS batteries to transfer
              switches for network racks.
            </p>
          )}
        </div>
      </div>
      <Work />
      <section className="wrap block-y grid md:grid-cols-2 gap-9 items-center" id="coverage">
        <div>
          <div className="eyebrow">Locations</div>
          <h2>Service coverage</h2>
          <div className="chips my-6">
            {locations.map((l, i) => (
              <button className="chip" key={i} onClick={() => setSite(l)} aria-pressed={site === l}>
                {l.city}
              </button>
            ))}
          </div>
          <p className="txt mb-5">
            {site?.address || 'Contact us to check availability for your city.'}
          </p>
          <Link to="/enquiry?type=service" className="link">
            Check your location <ArrowUpRight size={17} />
          </Link>
        </div>
        {mapped ? (
          <iframe
            title="Service location"
            loading="lazy"
            className="rounded-xl w-full h-72"
            src={
              'https://www.openstreetmap.org/export/embed.html?bbox=' +
              [site.lng - 0.12, site.lat - 0.09, site.lng + 0.12, site.lat + 0.09].join(',') +
              '&layer=mapnik&marker=' +
              site.lat +
              ',' +
              site.lng
            }
          />
        ) : (
          <div
            className="screen grid place-items-center h-64"
            style={{
              backgroundImage: 'radial-gradient(#c3d2e7 1px, transparent 1px)',
              backgroundSize: '13px 13px',
            }}
          >
            <div className="btn btn-dark">
              <MapPin size={17} className="text-skyline" />
              {site?.city || 'Ask about coverage'}
            </div>
          </div>
        )}
      </section>
    </>
  )
}
