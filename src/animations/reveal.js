// ===== Scroll reveal cho mọi phần tử [data-reveal] =====
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export function initReveals() {
  gsap.utils.toArray('[data-reveal]').forEach((el) => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
    })
  })
}

// ===== Pin section showcase + parallax nhẹ =====
export function initShowcasePin() {
  const showcase = document.querySelector('.showcase')
  const sticky = document.querySelector('.showcase__sticky')
  if (!showcase || !sticky) return

  ScrollTrigger.create({
    trigger: showcase,
    start: 'top top',
    end: '+=80%',
    pin: sticky,
    pinSpacing: true,
  })

  gsap.to(sticky, {
    yPercent: -15,
    ease: 'none',
    scrollTrigger: {
      trigger: showcase,
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    },
  })
}
