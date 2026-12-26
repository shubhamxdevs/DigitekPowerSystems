import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowUpRight, Mail, MapPin, Phone, MessageCircle, CheckCircle2, X } from 'lucide-react'
import { business } from '../../config'
import { products, general } from '../products'
import { industries, services, known } from '../content'
import { emailReady, sendEnquiry } from '../emailjs'

const labels = { sales: 'Product enquiry', service: 'Service request', callback: 'Callback' }
const details = [
  { icon: Phone, label: 'Phone', value: business.phone, href: 'tel:' + business.phone },
  { icon: Mail, label: 'Email', value: business.email, href: 'mailto:' + business.email },
  { icon: MapPin, label: 'Office', value: business.address },
]
const number = business.whatsapp.replace(/\D/g, '')
const mobileReady = known(business.whatsapp) && /^\d{8,15}$/.test(number)

export default function Contact() {
  const [query] = useSearchParams()
  const [type, setType] = useState(
    Object.hasOwn(labels, query.get('type')) ? query.get('type') : 'sales',
  )
  const [product, setProduct] = useState(
    products.find((p) => p.slug === query.get('product'))?.name || general,
  )
  const [service, setService] = useState(
    services.find((s) => s.id === query.get('service'))?.name || 'General support',
  )
  const [context, setContext] = useState(
    [industries.find((s) => s.id === query.get('industry'))?.name, query.get('load')?.slice(0, 350)]
      .filter(Boolean)
      .join(' · '),
  )
  const [sending, setSending] = useState(false)
  const [notice, setNotice] = useState('')
  const [success, setSuccess] = useState(false)
  const call = type === 'callback'
  const support = type === 'service'
  const request = [labels[type], product, support ? service : '', context]
    .filter(Boolean)
    .join(' · ')

  async function handleSubmit(e) {
    e.preventDefault()
    if (sending) return
    if (!emailReady) {
      setNotice('Enquiry not sent. Add the EmailJS settings in config.js first.')
      return
    }
    const form = e.currentTarget
    const fields = Object.fromEntries(new FormData(form))
    for (const key in fields) fields[key] = fields[key].trim()
    if (
      !fields.from_name ||
      (!call && !fields.message) ||
      (fields.phone && !/^\d{7,15}$/.test(fields.phone.replace(/\D/g, ''))) ||
      (type !== 'sales' && !fields.phone)
    ) {
      setNotice('Please check your name, phone number and request details.')
      return
    }
    // Include additional details in message so the original six-variable template still works.
    const extra = [
      ['Request', labels[type]],
      ['Application', context],
      ['City', fields.city],
      ['Quantity', fields.quantity],
      ['Backup time', fields.runtime],
      ['Service', fields.service],
      ['Equipment', fields.model],
      ['Serial number', fields.serial],
      ['Call time', fields.call_time],
    ]
      .filter(([, value]) => value)
      .map(([k, v]) => k + ' – ' + v)
    setSending(true)
    setNotice('Sending…')
    try {
      await sendEnquiry({
        ...fields,
        enquiry_type: labels[type],
        application: context,
        message: [fields.message, ...extra].filter(Boolean).join('\n'),
      })
      form.reset()
      setContext('')
      setProduct(general)
      setService('General support')
      setNotice('')
      setSuccess(true)
    } catch {
      setNotice(
        'Delivery could not be confirmed. Your details are still here. Please retry or contact us directly.',
      )
    } finally {
      setSending(false)
    }
  }

  return (
    <section className="relative bg-fog">
      <div className="absolute inset-x-0 top-0 h-[335px] bg-night" />
      <div className="wrap relative py-12 lg:py-20">
        <div className="eyebrow text-skyline">Contact Digitek</div>
        <h1 className="display text-white mb-9">How can we help?</h1>
        <div className="grid lg:grid-cols-[1.65fr_1fr] gap-6 items-start">
          <div className="sheet min-w-0 shadow-sm">
            {success ? (
              <div role="status" className="py-10">
                <CheckCircle2 size={52} className="mb-5 text-brand" />
                <h2 className="text-3xl">Thank you. Your request was sent.</h2>
                <button onClick={() => setSuccess(false)} className="btn mt-6">
                  New enquiry
                </button>
              </div>
            ) : (
              <>
                <div className="chips mb-6" role="group" aria-label="Enquiry type">
                  {Object.entries(labels).map(([key, label]) => (
                    <button
                      className="chip max-xs:px-2.5"
                      key={key}
                      aria-pressed={type === key}
                      disabled={sending}
                      onClick={() => {
                        setType(key)
                        setNotice('')
                      }}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <form
                  onSubmit={handleSubmit}
                  onChange={() => setNotice('')}
                  aria-label="Digitek enquiry"
                >
                  <fieldset
                    disabled={sending}
                    className="grid min-w-0 gap-4 text-sm font-medium xs:grid-cols-2"
                  >
                    {context && (
                      <div className="col-span-full flex gap-3 items-center justify-between bg-fog rounded-md p-3 text-sm wrap-anywhere">
                        {context}
                        <button
                          className="shrink-0"
                          type="button"
                          onClick={() => setContext('')}
                          aria-label="Remove application details"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    )}
                    <label className="col-span-full">
                      Product
                      <select
                        className="field"
                        name="product"
                        value={product}
                        onChange={(e) => setProduct(e.target.value)}
                      >
                        <option>{general}</option>
                        {products.map((p) => (
                          <option key={p.slug}>{p.name}</option>
                        ))}
                      </select>
                    </label>
                    <label>
                      Full name *
                      <input
                        className="field"
                        required
                        autoComplete="name"
                        name="from_name"
                        maxLength={90}
                      />
                    </label>
                    <label>
                      Company
                      <input
                        name="company"
                        autoComplete="organization"
                        className="field"
                        maxLength={120}
                      />
                    </label>
                    <label>
                      Email address *
                      <input
                        className="field"
                        type="email"
                        required
                        autoComplete="email"
                        name="reply_to"
                        maxLength={150}
                      />
                    </label>
                    <label>
                      Phone {type !== 'sales' && '*'}
                      <input
                        name="phone"
                        className="field"
                        type="tel"
                        autoComplete="tel"
                        required={type !== 'sales'}
                        maxLength={25}
                      />
                    </label>
                    <label>
                      City or site location
                      <input
                        className="field"
                        name="city"
                        autoComplete="address-level2"
                        maxLength={120}
                      />
                    </label>
                    {call && (
                      <label>
                        Preferred time (IST)
                        <input className="field" type="time" name="call_time" />
                      </label>
                    )}
                    {support && (
                      <>
                        <label>
                          Service
                          <select
                            className="field"
                            name="service"
                            value={service}
                            onChange={(e) => setService(e.target.value)}
                          >
                            <option>General support</option>
                            {services.map((s) => (
                              <option key={s.id}>{s.name}</option>
                            ))}
                          </select>
                        </label>
                        <label>
                          Existing model
                          <input name="model" className="field" maxLength={90} />
                        </label>
                        <label>
                          Serial number
                          <input name="serial" className="field" maxLength={90} />
                        </label>
                      </>
                    )}
                    {type === 'sales' && (
                      <>
                        <label>
                          Quantity
                          <input
                            type="number"
                            name="quantity"
                            className="field"
                            min="1"
                            max="100000"
                            defaultValue="1"
                          />
                        </label>
                        <label className="col-span-full">
                          Backup time needed
                          <input
                            name="runtime"
                            className="field"
                            placeholder="For example, 30 minutes"
                            maxLength={70}
                          />
                        </label>
                      </>
                    )}
                    <label className="col-span-full">
                      {support
                        ? 'Describe the issue *'
                        : call
                          ? 'What should we discuss?'
                          : 'Your requirements *'}
                      <textarea
                        className="field resize-y"
                        name="message"
                        required={!call}
                        rows={3}
                        maxLength={2500}
                      />
                    </label>
                    <button type="submit" className="btn col-span-full">
                      {call
                        ? 'Request callback'
                        : support
                          ? 'Send service request'
                          : 'Send enquiry'}{' '}
                      <ArrowUpRight size={18} />
                    </button>
                  </fieldset>
                  <p role="status" className="mt-4 small">
                    {notice ||
                      (!emailReady && 'Preview only. Email delivery is not connected yet.')}
                  </p>
                </form>
              </>
            )}
          </div>
          <aside className="sheet">
            <h2 className="text-2xl">Speak to Digitek</h2>
            <dl className="grid gap-6 mt-7">
              {details.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-center gap-4">
                  <span className="size-11 rounded-full bg-fog grid place-items-center shrink-0">
                    <Icon size={19} />
                  </span>
                  <div className="min-w-0">
                    <dt className="label text-muted">{label}</dt>
                    <dd className="font-semibold wrap-anywhere">
                      {href && known(value) ? (
                        <a className="hover:underline" href={href}>
                          {value}
                        </a>
                      ) : (
                        value
                      )}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
            {mobileReady ? (
              <a
                className="btn mt-8 w-full"
                target="_blank"
                rel="noopener noreferrer"
                href={
                  'https://wa.me/' +
                  number +
                  '?text=' +
                  encodeURIComponent('Hello Digitek, please help me with this request. ' + request)
                }
              >
                <MessageCircle size={18} />
                Chat on WhatsApp
              </a>
            ) : (
              business.showDrafts && <p className="mt-6 small">WhatsApp · XXXX</p>
            )}
          </aside>
        </div>
      </div>
    </section>
  )
}
