import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { modelPath } from '../content'
import { groups } from '../products'
import { Equipment } from './Shared'

export function Photo({ item, small }) {
  if (!item.image)
    return (
      <span className="flex flex-col gap-1 items-center text-center text-muted">
        <Equipment
          index={groups.indexOf(item.category)}
          className={small ? 'size-12' : 'size-12 xs:size-20'}
        />
        <span className="font-mono text-[9px] xs:text-[10px]">Photo · XXXX</span>
      </span>
    )
  return (
    <img
      src={item.image}
      alt={item.name}
      loading="lazy"
      className="max-h-full max-w-full object-contain mix-blend-multiply motion-safe:transition-transform duration-500 group-hover:scale-105"
    />
  )
}

export function ProductCard({ item }) {
  return (
    <Link
      to={modelPath(item)}
      aria-label={'View details for ' + item.name}
      className="group grid h-full min-w-0 grid-cols-[26%_1fr_auto] items-center gap-3 rounded-xl border border-line bg-fog p-3 transition-colors hover:border-brand/50 xs:grid-cols-[1fr_auto] xs:gap-x-2 xs:gap-y-4 xs:p-5"
    >
      <div className="flex h-20 items-center justify-center xs:col-span-full xs:h-40 xs:px-4 xl:h-44">
        <Photo item={item} />
      </div>
      <div>
        <p className="label text-muted max-xs:text-[9px] max-xs:tracking-[.06em]">
          {item.category}
        </p>
        <h3 className="mt-1 text-base xs:text-lg xl:text-[22px]">{item.name}</h3>
        <p className="mt-1 text-xs text-muted xs:text-sm">{item.rating}</p>
      </div>
      <span className="round size-8 border-line bg-white text-brand group-hover:bg-brand group-hover:border-brand group-hover:text-white xs:size-9">
        <ArrowUpRight size={17} />
      </span>
    </Link>
  )
}
