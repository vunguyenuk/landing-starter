// ===== Lenis smooth scroll, nối với GSAP ScrollTrigger =====
// Đây là cách tích hợp chuẩn để ScrollTrigger luôn đồng bộ với Lenis.
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export function initSmoothScroll() {
  const lenis = new Lenis({
    duration: 1.1,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // ease-out expo
    smoothWheel: true,
  })

  // Mỗi lần Lenis scroll -> báo ScrollTrigger cập nhật
  lenis.on('scroll', ScrollTrigger.update)

  // Dùng ticker của GSAP để chạy Lenis (1 vòng lặp duy nhất, mượt hơn)
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000)
  })
  gsap.ticker.lagSmoothing(0)

  return lenis
}
