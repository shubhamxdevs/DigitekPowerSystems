import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowUpRight, ArrowRight, Download, Plus, ZoomIn, Check, ChevronRight } from 'lucide-react'
import { products } from '../products'
import { groupPath, enquiryPath, pdfPath } from '../content'
import { Photo, ProductCard } from './ProductCard'
import { Modal, Missing } from './Shared'

export function Showcase() {
  return (
    <section className="wrap block-y" id="products" aria-labelledby="product-heading">
      <div className="deck">
        <div>
          <p className="eyebrow">Product portfolio</p>
          <h2 id="product-heading">Explore our range</h2>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          <Link className="link" to="/finder">
            Help me choose <ArrowRight size={16} />
          </Link>
          <Link className="link text-brand" to="/products">
            Filter &amp; compare <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
      <div className="product-grid">
        {products.map((item) => (
          <ProductCard key={item.slug} item={item} />
        ))}
      </div>
    </section>
  )
}

export function Questions({ items }) {
  return (
    <div>
      {items.map(([question, answer]) => (
        <details key={question} className="border-t border-line last:border-b">
          <summary className="flex justify-between gap-3 items-center py-5 font-semibold text-left list-none">
            {question}
            <Plus size={18} />
          </summary>
          <p className="txt pb-6">{answer}</p>
        </details>
      ))}
    </div>
  )
}

function Gallery({ item }) {
  const images = [item.image, ...(item.gallery || [])].filter(Boolean)
  const [index, setIndex] = useState(0)
  const [zoom, setZoom] = useState(false)
  const photo = { ...item, image: images[index] }
  return (
    <div>
      <button
        className="screen group relative flex items-center justify-center h-[300px] lg:h-[440px] p-12 w-full"
        onClick={() => setZoom(true)}
        disabled={!photo.image}
        aria-label="Enlarge photo"
      >
        <Photo item={photo} />
        {photo.image && <ZoomIn className="absolute right-5 bottom-5" size={20} />}
      </button>
      {images.length > 1 && (
        <div className="flex gap-3 mt-3 flex-wrap">
          {images.map((src, i) => (
            <button
              key={src}
              className="border border-line aria-pressed:border-ink p-2 rounded-md"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              <img
                src={src}
                className="size-14 object-contain"
                alt={item.name + ' view ' + (i + 1)}
              />
            </button>
          ))}
        </div>
      )}
      {zoom && (
        <Modal wide onClose={() => setZoom(false)}>
          <div className="p-9">
            <h2 id="modal-title" className="text-xl mb-5">
              {item.name}
            </h2>
            <img src={photo.image} className="w-full object-contain max-h-[68vh]" alt={item.name} />
          </div>
        </Modal>
      )}
    </div>
  )
}

export default function Product() {
  const { slug } = useParams()
  const item = products.find((p) => p.slug === slug)
  if (!item) return <Missing />
  const others = products
    .filter((p) => p !== item)
    .sort((a, b) => Number(b.category === item.category) - Number(a.category === item.category))
    .slice(0, 3)
  return (
    <>
      <div className="wrap pb-14 md:pb-20">
        <nav aria-label="Breadcrumb" className="chips text-xs text-muted py-7">
          <Link to="/products">Products</Link>
          <ChevronRight size={12} />
          <Link to={groupPath(item.category)}>{item.category}</Link>
          <ChevronRight size={12} />
          {item.name}
        </nav>
        <div className="grid md:grid-cols-2 gap-9 lg:gap-[7%] items-center">
          <Gallery key={slug} item={item} />
          <div>
            <p className="eyebrow">{item.category}</p>
            <h1 className="display lg:text-[clamp(42px,3.7vw,66px)]">{item.name}</h1>
            <p className="mt-4 text-lg font-semibold">{item.rating}</p>
            <p className="txt mt-3">{item.description}</p>
            <ul className="mt-6 mb-8 grid gap-3">
              {item.features.map((f) => (
                <li className="flex items-center gap-2 text-sm" key={f}>
                  <Check size={16} className="text-brand" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="chips gap-6">
              <Link to={enquiryPath({ product: slug })} className="btn">
                Enquire now <ArrowUpRight size={17} />
              </Link>
              <a href={pdfPath(item)} download={slug + '.pdf'} className="link">
                <Download size={17} />
                Datasheet (PDF)
              </a>
            </div>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-10 lg:gap-[7%] mt-14">
          <div>
            <h2 className="text-3xl mb-6">Technical specifications</h2>
            <table className="w-full text-sm text-left">
              <tbody>
                {Object.entries(item.specs).map(([k, v]) => (
                  <tr className="odd:bg-fog" key={k}>
                    <th className="px-4 py-3.5 font-medium">{k}</th>
                    <td className="p-3">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div>
            <h2 className="text-3xl mb-4">Typical applications</h2>
            <p className="txt mb-6">{item.uses}</p>
            <Questions
              items={[
                [item.question, item.answer],
                [
                  'What should I include in a quotation request?',
                  'Share the quantity, delivery city and any existing equipment models. Include the required runtime if you need backup power.',
                ],
              ]}
            />
          </div>
        </div>
      </div>
      <div className="bg-fog">
        <div className="wrap block-y">
          <h2 className="mb-8">Related products</h2>
          <div className="tiles">
            {others.map((p) => (
              <ProductCard key={p.slug} item={p} />
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
