import { Link, useSearchParams } from 'react-router-dom'
import { enquiryPath } from '../content'
import { Intro } from './Shared'
import { useState } from 'react'
import { ArrowUpRight, Columns2, X } from 'lucide-react'
import { groups, products } from '../products'
import { Modal } from './Shared'
import { Photo, ProductCard } from './ProductCard'

function Comparison({ items, close }) {
  const rows = [
    ['Category', (item) => item.category],
    ['Specification', (item) => item.rating],
    ...[...new Set(items.flatMap((p) => Object.keys(p.specs)))].map((k) => [
      k,
      (item) => item.specs[k] || '—',
    ]),
    ['Application', (item) => item.uses],
    ['Features', (item) => item.features.join(' · ')],
  ]
  return (
    <Modal wide onClose={close}>
      <div className="py-8">
        <h2 className="px-5 mb-6 text-2xl sm:text-3xl" id="modal-title">
          Compare products
        </h2>
        <div className="overflow-x-auto" data-lenis-prevent tabIndex={0}>
          <table className="w-full text-left text-sm">
            <thead className="bg-fog">
              <tr>
                <th className="px-4 text-xs text-muted">Product</th>
                {items.map((item) => (
                  <th key={item.name} scope="col" className="min-w-[180px] p-4">
                    <div className="mb-4 h-20 flex justify-start">
                      <Photo item={item} small />
                    </div>
                    {item.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, value]) => (
                <tr key={label} className="border-b border-line align-top">
                  <th scope="row" className="p-4 text-xs">
                    {label}
                  </th>
                  {items.map((item) => (
                    <td key={item.name} className="p-4 text-muted">
                      {value(item)}
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <td />
                {items.map((item) => (
                  <td key={item.name} className="p-4">
                    <Link to={enquiryPath({ product: item.slug })} className="link" onClick={close}>
                      Get a quote <ArrowUpRight size={16} />
                    </Link>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </Modal>
  )
}

export default function Catalogue() {
  const [query, setQuery] = useSearchParams()
  const filter = groups.includes(query.get('category')) ? query.get('category') : 'All products'
  function browse(group) {
    setQuery(group === 'All products' ? {} : { category: group }, { replace: true })
  }
  const [compared, setCompared] = useState([])
  const [showComparison, setShowComparison] = useState(false)
  const visible = products.filter((item) => filter === 'All products' || item.category === filter)
  function toggle(item) {
    setCompared((current) =>
      current.includes(item) ? current.filter((entry) => entry !== item) : [...current, item],
    )
  }

  return (
    <>
      <Intro label="Equipment" title="Product catalogue">
        Check the specifications or select two or three products to compare.
      </Intro>
      <section id="products" className="wrap py-12">
        <div className="flex flex-wrap gap-5 items-center justify-between mb-8">
          <p className="label">
            {visible.length} {visible.length === 1 ? 'model' : 'models'}
          </p>
          <div role="group" aria-label="Filter products" className="flex flex-wrap gap-1.5">
            {['All products', ...groups].map((group) => (
              <button
                key={group}
                onClick={() => browse(group)}
                aria-pressed={filter === group}
                className="rounded-full px-3.5 py-2.5 border border-line tracking-[-.01em] text-xs xl:text-[13px] font-medium hover:border-ink aria-pressed:bg-brand aria-pressed:border-brand aria-pressed:text-white transition-colors"
              >
                {group}
              </button>
            ))}
          </div>
        </div>
        <div className="product-grid">
          {visible.map((item) => {
            const included = compared.includes(item)
            return (
              <article key={item.slug} className="grid grid-rows-[1fr_auto]">
                <ProductCard item={item} />
                <label className="flex w-fit items-center gap-2 text-sm text-muted py-2 px-2 cursor-pointer has-disabled:opacity-45">
                  <input
                    type="checkbox"
                    className="size-4 accent-brand cursor-pointer"
                    checked={included}
                    aria-label={'Compare ' + item.name}
                    disabled={compared.length >= 3 && !included}
                    onChange={() => toggle(item)}
                  />{' '}
                  Compare
                </label>
              </article>
            )
          })}
        </div>
        {compared.length > 0 && (
          <div className="sticky z-10 bottom-3 mt-5 rounded-xl bg-ink text-white flex flex-wrap items-center justify-between gap-3 p-4 shadow-lg enter">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="label text-skyline">{compared.length} / 3 selected</span>
              {compared.map((item) => (
                <button
                  key={item.name}
                  className="flex gap-2 items-center text-xs hover:text-skyline"
                  aria-label={'Remove ' + item.name}
                  onClick={() => toggle(item)}
                >
                  {item.name} <X size={14} />
                </button>
              ))}
            </div>
            <button
              disabled={compared.length < 2}
              onClick={() => setShowComparison(true)}
              className="btn h-10 text-xs"
            >
              <Columns2 size={15} />
              {compared.length < 2 ? 'Select one more' : 'Compare products'}
            </button>
          </div>
        )}
        {showComparison && <Comparison items={compared} close={() => setShowComparison(false)} />}
      </section>
    </>
  )
}
