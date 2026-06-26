// ===== Entry point =====
import './styles/main.css'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { initSmoothScroll } from './animations/smoothScroll.js'
import { initHero } from './animations/hero.js'
import { initReveals, initShowcasePin } from './animations/reveal.js'

// Đăng ký plugin GSAP (bắt buộc với ScrollTrigger)
gsap.registerPlugin(ScrollTrigger)


gsap.registerEffect({
  name: "fade",
  effect: (targets, config) => {
    return gsap.to(targets, { duration: config.duration, opacity: 0 });
  },
  defaults: { duration: 15 }, //defaults get applied to any "config" object passed to the effect
  extendTimeline: true, //now you can call the effect directly on any GSAP timeline to have the result immediately inserted in the position you define (default is sequenced at the end)
});

gsap.effects.fade(".box", { duration: 2 }); //call the effect like any other GSAP method

// Chờ DOM sẵn sàng rồi khởi động lần lượt
window.addEventListener('DOMContentLoaded', () => {
  initSmoothScroll() // 1. smooth scroll trước
  initHero()         // 2. intro hero
  initReveals()      // 3. reveal theo scroll
  initShowcasePin()  // 4. pin + parallax

  // Sau khi mọi thứ dựng xong, refresh để ScrollTrigger đo lại vị trí
  ScrollTrigger.refresh()
})
