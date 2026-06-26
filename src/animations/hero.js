// ===== Hero intro animation =====
import gsap from 'gsap'

export function initHero() {
  const lines = gsap.utils.toArray('[data-hero-line]')

  gsap.to(lines, {
    opacity: 1,
    y: 0,
    duration: 1,
    ease: 'power3.out',
    stagger: 0.12,
    delay: 0.2,
  })
}
