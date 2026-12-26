import { Link } from 'react-router-dom'
import { groupPath } from '../content'
import { useRef, useState } from 'react'
import { ArrowUpRight, ArrowLeft, ArrowRight, SlidersHorizontal } from 'lucide-react'
import { groups } from '../products'
import { Equipment } from './Shared'

const slides = [
  {
    photo: 'hero',
    src: '/images/hero.webp',
    label: 'Business power solutions',
    title: 'Power without',
    accent: 'interruption.',
    description:
      'UPS systems, batteries and automatic transfer switches for the equipment your business depends on.',
    action: 'Explore products',
    group: 'All products',
  },
  {
    photo: 'battery',
    src: '/images/battery.webp',
    label: 'Backup batteries',
    title: 'Backup power,',
    accent: 'ready to go.',
    description:
      'Explore sealed, maintenance-free batteries for desktop UPS systems, emergency lighting and larger installations.',
    action: 'View batteries',
    group: 'SMF batteries',
  },
  {
    photo: 'switch',
    src: '/images/switch.webp',
    label: 'Automatic transfer switches',
    title: 'Two sources.',
    accent: 'One supply.',
    description:
      'Connect a single-input server to two independent power feeds with a rack-mounted automatic transfer switch.',
    action: 'View switches',
    group: 'Transfer switches',
  },
]

export default function Hero() {
  const [current, setCurrent] = useState(0)
  const start = useRef(null)
  const slide = slides[current]
  function move(step) {
    setCurrent((index) => (index + step + slides.length) % slides.length)
  }

  return (
    <>
      <section
        id="home"
        className="hero relative flex items-center text-white"
        aria-label="Power solutions"
        aria-roledescription="carousel"
        onTouchStart={(e) => {
          start.current = e.touches[0]
        }}
        onTouchEnd={(e) => {
          const x = start.current.clientX - e.changedTouches[0].clientX
          if (
            Math.abs(x) > 60 &&
            Math.abs(x) > Math.abs(start.current.clientY - e.changedTouches[0].clientY) * 1.5
          )
            move(x > 0 ? 1 : -1)
        }}
      >
        <div key={slide.photo} className={'stage ' + slide.photo}>
          <img className="reveal" src={slide.src} alt="" fetchPriority="high" />
        </div>
        <div className="wrap pt-11 pb-[clamp(290px,70vw,460px)] nav:pt-0 nav:pb-10">
          <div aria-live="polite" aria-atomic="true">
            <div key={slide.photo} className="enter">
              <div className="label flex items-center gap-3 text-skyline mb-5 nav:mb-6 max-sm:text-[10px]">
                <svg
                  width="40"
                  height="19"
                  viewBox="0 0 40 19"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M0 10h10l4-6 5 13 5-16 4 9h12" />
                </svg>
                {slide.label}
              </div>
              <h1 className="text-[clamp(36px,10.95vw,78px)] nav:text-[clamp(59px,5.95vw,105px)] leading-[1.045] tracking-[-.053em]">
                {slide.title}
                <br />
                <span className="text-[#72adff]">{slide.accent}</span>
              </h1>
              <p className="mt-5 nav:mt-6 max-w-[510px] nav:w-[42%] text-[#c7d4e9] leading-[1.65] text-[15px] nav:text-[clamp(16px,1.22vw,20px)]">
                {slide.description}
              </p>
            </div>
          </div>
          <div className="mt-7 nav:mt-9 flex items-center gap-2.5 xs:gap-4 max-xs:[&>*]:px-3 max-xs:[&>*]:text-[12px] max-xs:[&>*]:gap-2 max-[363px]:[&_svg]:hidden">
            <Link className="btn nav:h-[53px] nav:px-6 nav:text-[15px]" to={groupPath(slide.group)}>
              {slide.action}
              <ArrowUpRight size={18} />
            </Link>
            <Link className="btn btn-line nav:h-[53px] nav:px-6 nav:text-[15px]" to="/finder">
              <SlidersHorizontal size={17} />
              Help me choose
            </Link>
          </div>
        </div>
        <div className="wrap absolute bottom-2 nav:bottom-[6%] inset-x-0 flex items-center gap-2.5">
          <button
            className="round max-sm:size-9 bg-black/30"
            aria-label="Previous slide"
            onClick={() => move(-1)}
          >
            <ArrowLeft size={18} />
          </button>
          <button
            className="round max-sm:size-9 bg-black/30"
            aria-label="Next slide"
            onClick={() => move(1)}
          >
            <ArrowRight size={18} />
          </button>
          <div
            className="flex items-center ml-3 gap-3 text-xs font-mono"
            aria-label={`Slide ${current + 1} of 3`}
          >
            0{current + 1}
            <span className="w-20 sm:w-28 bg-white/30 h-[2px]">
              <span
                className="block h-full bg-skyline transition-transform duration-300"
                style={{ width: '33.333%', transform: 'translateX(' + current * 100 + '%)' }}
              />
            </span>
            <span className="text-white/65">03</span>
          </div>
        </div>
      </section>
      <nav
        aria-label="Browse equipment"
        className="bg-[#0b1c34] text-white border-y border-white/10"
      >
        <div className="wrap grid grid-cols-2 nav:grid-cols-4 max-nav:py-3">
          {groups.map((group, index) => (
            <Link
              key={group}
              to={groupPath(group)}
              className="group flex items-center gap-2 nav:gap-2 xl:gap-[1.1vw] font-display font-bold tracking-[-.017em] text-[11px] min-[385px]:text-xs xs:text-base nav:text-[clamp(13px,1.18vw,20px)] py-4 nav:py-8 hover:text-skyline transition-colors nav:px-[1.4vw] xl:px-[2.1vw] first:pl-0 last:pr-0 relative nav:not-last:after:absolute nav:not-last:after:right-0 nav:not-last:after:h-10 nav:not-last:after:w-px nav:not-last:after:bg-white/15"
            >
              <Equipment
                className="text-skyline size-6 min-[385px]:size-7 xs:size-10 xl:size-[46px] group-hover:-translate-y-1 transition-transform"
                index={index}
              />
              {group}
              <ArrowUpRight
                size={18}
                className="hidden min-[1160px]:block text-white/45 ml-auto transition group-hover:text-skyline group-hover:-translate-y-0.5"
              />
            </Link>
          ))}
        </div>
      </nav>
    </>
  )
}
