import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, X, ArrowRight, ArrowUpRight } from 'lucide-react'
import { groups } from '../products'
import { groupPath, enquiryPath } from '../content'
import { Intro, Equipment } from './Shared'

const needs = [
  [
    'Keep equipment running',
    'UPS systems',
    'List each device and its rated input power. You can leave unknown values blank and ask Digitek to check them.',
  ],
  [
    'Replace a battery',
    'SMF batteries',
    'Match the voltage, capacity, dimensions and terminals with the original battery.',
  ],
  [
    'Replace a cartridge',
    'Battery cartridges',
    'Include the UPS model and cartridge code in your request.',
  ],
  [
    'Switch between two feeds',
    'Transfer switches',
    'Tell us about your two power sources and the current rating of the connected equipment.',
  ],
]

export default function Finder() {
  const [selected, setSelected] = useState(0)
  const [, group, tip] = needs[selected]
  const [devices, setDevices] = useState([{ name: '', count: 1, watts: '' }])
  const total = devices.reduce((sum, d) => sum + Number(d.count) * Number(d.watts), 0)
  function update(i, key, value) {
    setDevices((prev) => prev.map((d, j) => (j === i ? { ...d, [key]: value } : d)))
  }
  const complete = devices.every(
    (d) =>
      d.watts > 0 &&
      d.watts <= 1000000 &&
      d.count > 0 &&
      d.count <= 9999 &&
      Number.isInteger(+d.count),
  )
  const summary =
    selected === 0
      ? devices
          .filter((d) => d.name || d.watts)
          .map((d) =>
            [
              d.count || '?',
              '×',
              d.name || 'device',
              d.watts ? d.watts + ' W' : 'power unknown',
            ].join(' '),
          )
          .join(', ')
      : ''
  const load =
    group +
    (summary ? ' · ' + summary : '') +
    (selected === 0 && complete ? ' · ' + Number(total.toFixed(2)) + ' W total' : '')
  return (
    <>
      <Intro title="Find the right equipment" label="Product finder">
        Choose your task to narrow down the catalogue or send a load estimate for review.
      </Intro>
      <section className="wrap block-y grid md:grid-cols-[1fr_1.65fr] gap-8 items-start">
        <div className="grid gap-3">
          {needs.map(([name, g], i) => (
            <button
              key={name}
              aria-pressed={i === selected}
              onClick={() => setSelected(i)}
              className="flex items-center text-left gap-4 border border-line rounded-lg p-4 hover:border-ink aria-pressed:bg-ink aria-pressed:text-white text-sm font-semibold"
            >
              <Equipment index={groups.indexOf(g)} className={selected === i ? 'text-skyline' : ''} />
              {name}
            </button>
          ))}
        </div>
        <div className="sheet">
          <h2 className="text-3xl mb-3">{group}</h2>
          <p className="txt">{tip}</p>
          {!selected && (
            <div className="mt-6">
              {devices.map((row, i) => (
                <div
                  key={i}
                  className="grid grid-cols-[minmax(0,1fr)_62px_75px_20px] gap-2 mb-4 items-end text-xs font-medium"
                >
                  <label>
                    Equipment
                    <input
                      className="field px-2"
                      placeholder="Server"
                      maxLength={28}
                      value={row.name}
                      onChange={(e) => update(i, 'name', e.target.value)}
                    />
                  </label>
                  <label>
                    Qty
                    <input
                      className="field px-2"
                      type="number"
                      min="1"
                      max="9999"
                      value={row.count}
                      onChange={(e) => update(i, 'count', e.target.value)}
                    />
                  </label>
                  <label>
                    W each
                    <input
                      className="field px-2"
                      type="number"
                      min="0"
                      step="any"
                      max="1000000"
                      value={row.watts}
                      onChange={(e) => update(i, 'watts', e.target.value)}
                    />
                  </label>
                  <button
                    className="mb-4 disabled:opacity-30"
                    disabled={devices.length === 1}
                    aria-label="Remove equipment"
                    onClick={() => setDevices(devices.filter((_, j) => i !== j))}
                  >
                    <X size={18} />
                  </button>
                </div>
              ))}
              {devices.length < 6 && (
                <button
                  className="link"
                  onClick={() => setDevices([...devices, { name: '', count: 1, watts: '' }])}
                >
                  <Plus size={16} />
                  Add equipment
                </button>
              )}
              <div className="p-5 mt-5 mb-3 bg-fog rounded-lg" aria-live="polite">
                <p className="label mb-2">Estimated connected load</p>
                <p className="text-3xl font-bold">
                  {complete ? total.toLocaleString('en-IN') + ' W' : '—'}
                </p>
                <p className="small mt-2">
                  {complete
                    ? 'Digitek can review your load, runtime and power factor before recommending a UPS.'
                    : 'Enter positive watts and whole quantities to total your load.'}
                </p>
              </div>
            </div>
          )}
          <div className="chips mt-6">
            <Link to={enquiryPath({ load })} className="btn">
              Ask Digitek <ArrowUpRight size={17} />
            </Link>
            <Link to={groupPath(group)} className="btn btn-dark">
              View products <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
