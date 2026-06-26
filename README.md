# Landing Starter — Vite + GSAP + Lenis

Starter vanilla JS cho landing page hiện đại. Cấu trúc section tuần tự
(hero → features → showcase → CTA → footer), GSAP + ScrollTrigger + Lenis
đã nối dây sẵn.

## Chạy thử (3 bước)

```bash
cd landing-starter
npm install
npm run dev
```

Vite sẽ tự mở `http://localhost:5173`. Sửa file là trình duyệt tự reload.

## Build production

```bash
npm run build      # xuất ra thư mục /dist
npm run preview    # xem thử bản build
```

## Cấu trúc

```
landing-starter/
├── index.html              # các section xếp tuần tự, gắn data-attribute
├── package.json
├── vite.config.js
├── public/                 # ảnh / video tĩnh bỏ vào đây
└── src/
    ├── main.js             # entry: đăng ký plugin + khởi động từng module
    ├── styles/
    │   ├── reset.css
    │   ├── variables.css   # design token — đổi màu/font ở đây
    │   └── main.css        # style từng section
    └── animations/
        ├── smoothScroll.js # Lenis ↔ ScrollTrigger
        ├── hero.js         # intro hero
        └── reveal.js       # scroll reveal + pin showcase
```

## Thêm một section mới

1. Copy một `<section>` trong `index.html`, gắn `data-reveal` cho phần tử
   muốn animate khi cuộn tới.
2. Thêm style trong `src/styles/main.css`.
3. Không cần viết thêm JS — `initReveals()` tự bắt mọi `[data-reveal]`.

## Ghi chú

- GSAP giờ 100% miễn phí, gồm cả các plugin trước đây phải trả tiền
  (SplitText, MorphSVG, ScrollSmoother...). Cần plugin nào cứ import thêm.
- Muốn text tách chữ như site Awwwards: import `SplitText` từ `gsap/SplitText`.
- Phần `prefers-reduced-motion` đã được tôn trọng trong CSS.
# landing-starter
