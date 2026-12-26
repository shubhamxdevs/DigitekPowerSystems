import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight, Menu, X, ChevronDown, ArrowUp, ArrowRight } from 'lucide-react'
import { business } from '../../config'
import { groups } from '../products'
import { industries, services, groupPath, industryPath } from '../content'
import { Logo, Equipment } from './Shared'

const sections = [
  {
    name: 'Products',
    path: '/products',
    intro: 'Browse the catalogue or compare up to three models.',
    image: '/images/hero.webp',
    items: [
      ...groups.map((group) => [group, groupPath(group)]),
      ['Help me choose', '/finder'],
      ['Compare products', '/products'],
    ],
  },
  {
    name: 'Services',
    path: '/services',
    intro: 'Check availability for your site and equipment.',
    image: '/images/engineering.webp',
    items: [
      ...services.map((s) => [s.name, '/services/' + s.id]),
      ['Request support', '/enquiry?type=service'],
    ],
  },
  {
    name: 'Solutions',
    path: '/solutions',
    intro: 'Explore power requirements by industry.',
    image: '/images/dc.webp',
    items: industries.map((i) => [i.name, industryPath(i)]),
  },
  {
    name: 'Company',
    path: '/company',
    intro: 'Meet Digitek Power Systems.',
    image: '/images/engineering.webp',
    items: [
      ['About us', '/company'],
      ['Service coverage', '/company#coverage'],
      ['Contact us', '/enquiry'],
      ['Request a callback', '/enquiry?type=callback'],
    ],
  },
  {
    name: 'Resources',
    path: '/resources',
    intro: 'Product information for your purchasing team.',
    image: '/images/battery.webp',
    items: [
      ['Download centre', '/resources'],
      ['Product finder', '/finder'],
      ['Buying questions', '/resources#faq'],
    ],
  },
]

export default function Header() {
  const [mobile, setMobile] = useState(false)
  const [panel, setPanel] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const ref = useRef(null)
  function close() {
    setMobile(false)
    setPanel(null)
  }
  useEffect(close, [location])
  useEffect(() => {
    function track() {
      setScrolled(window.scrollY > 12)
    }
    function outside(e) {
      if (!ref.current.contains(e.target)) close()
    }
    track()
    window.addEventListener('pointerdown', outside)
    window.addEventListener('scroll', track, { passive: true })
    return () => {
      window.removeEventListener('pointerdown', outside)
      window.removeEventListener('scroll', track)
    }
  }, [])
  const home = location.pathname === '/'
  return (
    <header
      ref={ref}
      className={`fixed z-40 inset-x-0 top-0 text-white border-b border-white/10 transition-colors ${home && !scrolled && !panel ? 'nav:bg-transparent bg-night' : 'bg-night/98 backdrop-blur-lg'}`}
      onKeyDown={(e) => {
        if (e.key === 'Escape') close()
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close()
      }}
    >
      <div className="wrap flex items-center justify-between h-[65px] nav:h-[79px] gap-3">
        <Logo onClick={close} />
        <button
          className="nav:hidden order-last"
          onClick={() => {
            setMobile(!mobile)
            setPanel(null)
          }}
          aria-label="Toggle navigation"
          aria-expanded={mobile}
          aria-controls="main-navigation"
        >
          {mobile ? <X /> : <Menu />}
        </button>
        <nav
          id="main-navigation"
          aria-label="Main"
          data-lenis-prevent
          className={`${mobile ? 'flex' : 'hidden'} absolute top-full inset-x-0 max-nav:max-h-[calc(100dvh-66px)] max-nav:overflow-y-auto flex-col bg-night px-[5.5vw] py-5 nav:flex nav:static nav:flex-row nav:bg-transparent nav:p-0 nav:gap-[clamp(14px,2.1vw,44px)] text-[14px] font-medium`}
        >
          {sections.map((s) => (
            <div key={s.name}>
              <button
                className="flex w-full items-center justify-between gap-1 py-3 hover:text-skyline aria-expanded:text-skyline aria-[current]:text-skyline"
                aria-expanded={panel === s}
                aria-current={location.pathname.startsWith(s.path) ? 'page' : undefined}
                onClick={() => setPanel(panel === s ? null : s)}
              >
                {s.name}
                <ChevronDown size={14} className={panel === s ? 'rotate-180' : ''} />
              </button>
              {panel === s && (
                <div className="nav:absolute nav:inset-x-0 nav:top-full bg-[#0b1c34] border-y border-white/10 text-white shadow-2xl">
                  <div className="wrap py-5 nav:py-9 grid nav:grid-cols-[1fr_2fr_1fr] items-start gap-5 nav:gap-12">
                    <div>
                      <p className="text-white/70 leading-relaxed mb-4 hidden nav:block">
                        {s.intro}
                      </p>
                      <Link to={s.path} onClick={close} className="link text-skyline">
                        Explore {s.name.toLowerCase()} <ArrowRight size={16} />
                      </Link>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-x-6">
                      {s.items.map(([name, path], i) => (
                        <Link
                          to={path}
                          key={name}
                          onClick={close}
                          className="flex gap-3 items-center py-3 border-b border-white/10 hover:text-skyline"
                        >
                          {s.path === '/products' && i < 4 && (
                            <Equipment index={i} className="size-6 text-skyline" />
                          )}
                          {name}
                        </Link>
                      ))}
                    </div>
                    <img
                      src={s.image}
                      alt=""
                      className="hidden nav:block w-full h-40 rounded-lg object-cover object-right"
                    />
                  </div>
                </div>
              )}
            </div>
          ))}
          <Link className="nav:hidden py-4 text-skyline" to="/enquiry" onClick={close}>
            Contact Digitek
          </Link>
        </nav>
        <Link
          to="/enquiry"
          className="btn ml-auto nav:ml-0 h-10 nav:h-11 px-3.5 nav:px-5 gap-2 nav:gap-5 max-sm:text-xs"
          onClick={close}
        >
          Get a quote <ArrowUpRight className="size-[18px] max-[365px]:hidden" />
        </Link>
      </div>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="bg-night text-white">
      <div className="wrap py-14">
        <div className="flex items-center justify-between flex-wrap gap-7 pb-9 border-b border-white/15">
          <Logo />
          <Link to="/enquiry" className="link text-skyline">
            Contact Digitek <ArrowUpRight size={18} />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 py-10">
          {sections.map((s) => (
            <div key={s.path}>
              <Link to={s.path} className="text-[15px] font-semibold hover:text-skyline">
                {s.name}
              </Link>
              <div className="mt-5 grid gap-3">
                {s.items.map(([name, path]) => (
                  <Link key={name} to={path} className="text-white/65 text-[13px] hover:text-skyline">
                    {name}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="border-t border-white/15 pt-6 text-xs text-white/65 flex flex-wrap gap-6 justify-between">
          <span>© {new Date().getFullYear()} Digitek Power Systems</span>
          <span className="wrap-anywhere">
            {business.phone} &nbsp; · &nbsp; {business.email}
          </span>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'instant' })}
            className="inline-flex items-center gap-2 hover:text-skyline"
          >
            Back to top <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  )
}
