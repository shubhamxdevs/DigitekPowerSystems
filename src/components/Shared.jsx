import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { X } from 'lucide-react'

export function Logo({ onClick }) {
  return (
    <Link to="/" onClick={onClick} className="inline-flex items-center gap-2 text-white">
      <img src="/logo.svg" width="51" height="40" alt="" className="w-[38px] nav:w-[50px]" />
      <span className="font-display font-extrabold text-[21px] nav:text-[27px] leading-[.92] tracking-[-.04em]">
        DIGITEK
        <span className="mt-1.5 block text-[7px] nav:text-[9px] tracking-[.225em] font-bold">
          POWER SYSTEMS
        </span>
      </span>
    </Link>
  )
}

export function Modal({ children, onClose, wide = false }) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return (
    <dialog
      data-lenis-prevent
      ref={ref}
      aria-labelledby="modal-title"
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      className={`w-[93vw] ${wide ? 'max-w-4xl' : 'max-w-xl'} rounded-2xl max-h-[90dvh] backdrop:bg-black/65 backdrop:backdrop-blur-sm`}
    >
      <div className="relative">
        <button
          onClick={onClose}
          aria-label="Close dialog"
          className="round absolute size-9 right-3 top-3 z-10 bg-white border-line"
        >
          <X size={18} />
        </button>
        {children}
      </div>
    </dialog>
  )
}

// Category line drawings are independent of the catalogue photos.
export function Equipment({ index, className = '' }) {
  return (
    <svg
      width="44"
      height="44"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      {
        [
          <g key="ups">
            <path d="M7 9 22 4h17l-15 5H7v34h17V9m15-5v32l-15 7M11 15h9v5h-9zM11 30h9m-9 4h9m-9 4h9M15 24h1M29 27l5-2m-5 6 5-2m-5 6 5-2" />
          </g>,
          <g key="battery">
            <path d="m3 15 11-6h30v24l-10 6H3zm0 0h31v24m0-24 10-6M3 20h31l10-6M9 15v-4h5v4m10 0v-4h5v4M8 26h5m-2.5-2.5v5M24 26h5M9 33h20" />
          </g>,
          <g key="cartridge">
            <path d="m2 28 23-17h21v11L22 39H2zm0 0h20v11m0-11 24-17M9 28l23-17m-16 17 23-17M6 32h4v3H6zm8 0h4v3h-4zm13 0 14-10" />
          </g>,
          <g key="switch">
            <path d="M2 21 15 12h31v14l-13 9H2zm0 0h31v14m0-14 13-9M6 26h7v5H6zm12 0h2m4 0h4m-10 5h2m4 0h4m9-5 5-4" />
          </g>,
        ][index]
      }
    </svg>
  )
}

export function Intro({ label, title, children }) {
  return (
    <div className="bg-ink text-white">
      <div className="wrap py-12 lg:py-17">
        <p className="eyebrow text-skyline">{label}</p>
        <h1 className="display">{title}</h1>
        {children && <div className="mt-4 max-w-2xl leading-relaxed text-white/70">{children}</div>}
      </div>
    </div>
  )
}

export function CTA() {
  return (
    <aside className="bg-ice">
      <div className="wrap py-10 md:py-14 flex flex-wrap justify-between gap-6 items-center">
        <h2 className="text-[clamp(28px,3vw,48px)]">What do you need to keep running?</h2>
        <Link to="/enquiry" className="btn">
          Talk to Digitek <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </aside>
  )
}

export function Missing() {
  return (
    <div className="wrap block-y">
      <h1 className="display">Page not found</h1>
      <Link to="/" className="btn mt-6">
        Return home
      </Link>
    </div>
  )
}
