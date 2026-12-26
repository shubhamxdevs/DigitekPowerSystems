import { useLayoutEffect, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { gsap } from 'gsap'
import Lenis from 'lenis'

export default function NavigationEffects() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!matchMedia('(prefers-reduced-motion: no-preference) and (pointer: fine)').matches) return
    const scroll = new Lenis({
      autoRaf: true,
      lerp: 0.17,
      prevent: (node) =>
        !!node.closest?.('dialog, [data-lenis-prevent]') ||
        !!document.querySelector('dialog[open]'),
    })
    return () => scroll.destroy()
  }, [pathname])

  useLayoutEffect(() => {
    const h1 = document.querySelector('main h1')
    document.title =
      (pathname === '/' ? 'Business UPS & Batteries' : h1?.textContent || 'Power protection') +
      ' | Digitek Power Systems'
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
    document.getElementById('main')?.focus({ preventScroll: true })
  }, [pathname, hash])

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue
          observer.unobserve(target)
          if (target.hasAttribute('data-count')) {
            const n = Number(target.dataset.count)
            if (Number.isFinite(n))
              gsap.fromTo(
                target,
                { textContent: 0 },
                { textContent: n, snap: { textContent: 1 }, duration: 1.1 },
              )
          } else {
            gsap.fromTo(
              target,
              { y: 18, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.56,
                ease: 'power2.out',
                clearProps: 'transform,opacity',
              },
            )
          }
        }
      },
      { threshold: 0.06 },
    )
    document
      .querySelectorAll('main [data-rise], main [data-count]')
      .forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [pathname])
  return null
}
