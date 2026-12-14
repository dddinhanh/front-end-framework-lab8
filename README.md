# Lab 8 — Nuxt.js & Triển khai Netlify qua GitHub

Dự án thực hành **Lab 8** môn **Front End Framework (WEB2072)** xây dựng bằng **Nuxt 4**, **Vue 3**, **Bootstrap 5** và thiết kế theo chuẩn `design-taste-frontend` (bảng màu Plum-black & Pink, font `Bricolage Grotesque`).

## Liên kết triển khai & Mã nguồn

- **Live Demo (Netlify):** https://front-end-framework-lab8.netlify.app/
- **GitHub Repository:** https://github.com/dddinhanh/front-end-framework-lab8

## Cấu trúc bài làm

- `app/app.vue` — Thành phần gốc nhúng `<NuxtPage />`, `<NuxtRouteAnnouncer />`, thanh điều hướng `<SiteHeader />` và `<SiteFooter />`.
- `app/pages/index.vue` — **Bài 1**: Trang chủ giới thiệu Nuxt.js (SSR & SPA), kèm bộ kiểm tra tuyến đường tương tác trực tiếp (`RouteInspector`) và trình tạo lệnh Git/Netlify.
- `app/pages/about.vue` — **Bài 2**: Trang `/about` so sánh Nuxt.js và Vue.js (Rendering, Routing, Quản lý trạng thái, SEO, Deploy Netlify) dùng bảng Bootstrap đáp ứng đa màn hình.
- `app/pages/benefits.vue` — **Bài 2**: Trang `/benefits` liệt kê 5 lợi ích cốt lõi của Nuxt.js kèm minh họa cấu hình tương ứng.
- `netlify.toml` — **Bài 4**: Cấu hình build tĩnh tự động cho Netlify (`npm run generate` → `dist`).

## Hướng dẫn chạy local

```bash
cd front-end-framework-lab8

# Cài đặt thư viện (nếu chưa cài)
npm install

# Chạy môi trường phát triển (Dev Server)
npm run dev

# Hoặc build bản tĩnh & xem trước
npm run generate
npm run preview
```

## Đẩy code lên GitHub & Triển khai Netlify (Bài 4)

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <url-github-repo>
git branch -M main
git push -u origin main
```

Sau khi push lên GitHub, đăng nhập **Netlify** → **Add new site** → **Import an existing project** → chọn kho GitHub vừa tạo. Netlify sẽ tự đọc tệp `netlify.toml` với:
- **Build command:** `npm run generate`
- **Publish directory:** `dist`
