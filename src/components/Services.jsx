import { Link, useParams } from 'react-router-dom'
import {
  ArrowUpRight,
  BatteryCharging,
  Wrench,
  ClipboardCheck,
  PlugZap,
  Headphones,
  CalendarDays,
  ArrowRight,
} from 'lucide-react'
import { services, enquiryPath, downloads, pdfPath } from '../content'
import { Intro, Missing } from './Shared'
import { Questions } from './Product'
import { Download } from 'lucide-react'

const icons = {
  installation: PlugZap,
  maintenance: CalendarDays,
  batteries: BatteryCharging,
  inspection: ClipboardCheck,
  repair: Wrench,
  'service-call': Headphones,
}

export function Services({ home = false }) {
  return (
    <>
      {!home && (
        <Intro label="Support" title="Service enquiries">
          Check coverage and availability with Digitek before scheduling a visit.
        </Intro>
      )}
      <div className="wrap block-y">
        <div className="deck">
          <div>
            <p className="eyebrow">Equipment support</p>
            <h2>How can we help?</h2>
          </div>
          <Link to="/enquiry?type=service" className="btn btn-dark">
            Request support <ArrowUpRight size={18} />
          </Link>
        </div>
        {services.length > 0 && (
          <div className="tiles">
            {services.map((s) => {
              const Icon = icons[s.id]
              return (
                <Link
                  key={s.id}
                  to={'/services/' + s.id}
                  className="group sheet hover:bg-ink hover:text-white transition-colors duration-300"
                >
                  <div className="flex justify-between items-center">
                    <span className="bg-ice grid place-items-center rounded-full size-12 text-brand">
                      <Icon strokeWidth={1.6} size={23} />
                    </span>
                    <ArrowUpRight size={20} />
                  </div>
                  <h3 className="mt-7 mb-2 text-xl">{s.name}</h3>
                  <p className="small group-hover:text-white/80">{s.summary}</p>
                  {!s.confirmed && (
                    <p className="mt-4 label text-muted group-hover:text-white/70">
                      Availability · XXXX
                    </p>
                  )}
                </Link>
              )
            })}
          </div>
        )}
        {!services.length && (
          <p className="txt">
            Send a request with your equipment model and location to check service availability.
          </p>
        )}
      </div>
    </>
  )
}

export function Service() {
  const { id } = useParams()
  const item = services.find((s) => s.id === id)
  if (!item) return <Missing />
  return (
    <>
      <Intro title={item.name} label="Service enquiries">
        {item.summary}
      </Intro>
      <div className="wrap block-y grid gap-10 md:grid-cols-2 items-center">
        <div>
          <Link to="/services" className="eyebrow">
            All services
          </Link>
          <h2>What to include</h2>
          <p className="txt my-6">{item.details}</p>
          {!item.confirmed && (
            <p className="small mb-5">
              Availability · XXXX. Ask Digitek to confirm coverage for your site.
            </p>
          )}
          <Link to={enquiryPath({ type: 'service', service: id })} className="btn">
            Request support <ArrowRight size={18} />
          </Link>
        </div>
        <img
          src="/images/engineering.webp"
          alt="Illustration of electronics inspection"
          className="aspect-[1.6] object-cover rounded-2xl w-full"
        />
      </div>
    </>
  )
}

export function Resources({ home = false }) {
  return (
    <>
      {!home && (
        <Intro title="Download centre" label="Resources">
          Save the full product range or download a single model sheet for your team.
        </Intro>
      )}
      <section className="bg-fog">
        <div className="wrap block-y grid md:grid-cols-2 gap-7 lg:gap-14">
          <a
            href={pdfPath(downloads[0])}
            download="digitek-catalogue.pdf"
            className="min-h-80 overflow-hidden rounded-xl isolate flex flex-col justify-between relative p-7 md:p-10 text-white group bg-night"
          >
            <img
              className="photo absolute inset-0 -z-20 object-[85%_center] motion-safe:group-hover:scale-105 transition-transform duration-500"
              src="/images/hero.webp"
              loading="lazy"
              alt=""
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black via-black/60 to-black/10" />
            <div>
              <p className="eyebrow text-skyline">Resources</p>
              <h2 className="max-w-[8em] text-4xl md:text-5xl">Product catalogue</h2>
            </div>
            <span className="link text-skyline">
              <Download size={18} />
              Download PDF
            </span>
          </a>
          <div className="self-center">
            <h2 className="mb-5 text-3xl">Product datasheets</h2>
            {downloads.slice(1, home ? 4 : undefined).map((d) => (
              <a
                className="flex gap-3 justify-between items-center border-b border-line py-4 font-medium hover:underline"
                key={d.slug}
                href={pdfPath(d)}
                download={d.slug + '.pdf'}
              >
                {d.name}
                <span className="label flex items-center gap-2 text-muted">
                  PDF <Download size={16} />
                </span>
              </a>
            ))}
            {home && (
              <Link to="/resources" className="link mt-6">
                View all resources <ArrowRight size={16} />
              </Link>
            )}
          </div>
        </div>
      </section>
      {!home && (
        <section id="faq" className="wrap block-y grid gap-8 md:grid-cols-[1fr_1.5fr]">
          <h2>Buying questions</h2>
          <Questions
            items={[
              [
                'Which details help size a UPS?',
                'Start with an equipment list, individual wattages and the runtime you want. Digitek can check these against your site requirements.',
              ],
              [
                'What should I send for a replacement battery?',
                'Share the UPS model number, battery voltage, capacity, dimensions, quantity and original cartridge code if available.',
              ],
              [
                'How do I request pricing?',
                'Open a product and choose Enquire now. The shared enquiry form carries the model name automatically. Add the quantity and delivery city before sending.',
              ],
            ]}
          />
        </section>
      )}
    </>
  )
}
