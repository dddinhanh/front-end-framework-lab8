<script setup lang="ts">
import { computed, ref } from 'vue'
import { useHead } from '#app'
import { useReveal } from '~/composables/useReveal'

useHead({
  title: 'Lợi ích khi sử dụng Nuxt.js | Lab 8 — Front End Framework'
})

useReveal()

const selectedIndex = ref(0)

const benefitsList = [
  {
    text: 'Hỗ trợ SSR và CSR cho hiệu suất tối ưu.',
    detail: 'Trang đầu tiên được dựng sẵn HTML từ máy chủ giúp rút ngắn thời gian hiển thị nội dung đầu tiên, sau đó chuyển sang CSR mượt mà.',
    snippet: `export default defineNuxtConfig({\n  ssr: true\n})`
  },
  {
    text: 'Quản lý routing tự động thông qua hệ thống Pages.',
    detail: 'Mọi tệp .vue bên trong thư mục pages tự động tạo đường dẫn tương ứng, giảm thiểu sai sót khi dự án có nhiều màn hình.',
    snippet: `pages/\n  ├── index.vue     -> /\n  ├── about.vue     -> /about\n  └── benefits.vue  -> /benefits`
  },
  {
    text: 'Tích hợp dễ dàng với Vuex cho quản lý trạng thái.',
    detail: 'Nuxt cung cấp sẵn useState() cho SSR và kết hợp nhanh với Pinia hoặc Vuex mà không cần cấu hình đồng bộ phức tạp.',
    snippet: `const activeRoute = useState('route', () => '/')`
  },
  {
    text: 'Hỗ trợ SEO tốt hơn nhờ SSR.',
    detail: 'Công cụ tìm kiếm nhận được đầy đủ tiêu đề, mô tả và nội dung HTML ngay khi thu thập dữ liệu.',
    snippet: `useHead({\n  title: 'Lợi ích khi sử dụng Nuxt.js'\n})`
  },
  {
    text: 'Quản lý cấu hình đơn giản với các modules có sẵn.',
    detail: 'Tích hợp nhanh Bootstrap, tối ưu hình ảnh, i18n hay chuyển đổi adapter deploy Netlify chỉ trong một tệp nuxt.config.ts.',
    snippet: `css: ['bootstrap/dist/css/bootstrap.min.css']`
  }
]

const currentBenefit = computed(() => benefitsList[selectedIndex.value] ?? benefitsList[0])
</script>

<template>
  <div>
    <!-- Hero Banner (Dark field) -->
    <section class="band-dark" style="padding-block: clamp(3rem, 6vw, 5rem);" aria-labelledby="benefits-heading">
      <div class="taste-wrap">
        <div class="container-fluid px-0">
          <div class="row align-items-end g-4">
            <div class="col-12 col-lg-7">
              <h1 id="benefits-heading" class="hero-title lines">
                <span class="line"><span data-line style="--i: 0">Lợi ích khi</span></span>
                <span class="line"><span data-line style="--i: 1">sử dụng Nuxt.js</span></span>
              </h1>
            </div>
            <div class="col-12 col-lg-5" data-load style="--d: 320ms">
              <p class="mb-4" style="color: var(--muted); max-width: 100%;">
                Năm giá trị cốt lõi giúp Nuxt.js trở thành lựa chọn tiêu chuẩn cho ứng dụng Vue.js cần hiệu năng, SEO và triển khai nhanh lên Netlify.
              </p>
              <div class="d-flex flex-wrap align-items-center gap-4">
                <NuxtLink class="taste-link" to="/">
                  Trở về trang chính
                </NuxtLink>
                <NuxtLink class="taste-link" to="/about">
                  ← Xem so sánh với Vue.js
                </NuxtLink>
                <NuxtLink class="taste-btn" to="/#bai-4">
                  Tiếp theo: Bài 4 (Deploy) →
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Main Content: Benefits List + Live Inspector Fragment on Plum Field -->
    <section class="band-plum" aria-labelledby="benefits-list-heading">
      <div class="taste-wrap">
        <div class="container-fluid px-0">
          <div class="row g-5 align-items-start">
            <div class="col-12 col-lg-6">
              <h2 id="benefits-list-heading" class="section-title mb-4" data-reveal>
                Năm điểm mạnh cốt lõi
              </h2>

              <ul class="list-unstyled d-flex flex-column gap-3 m-0 p-0">
                <li
                  v-for="(item, idx) in benefitsList"
                  :key="item.text"
                  data-reveal
                  class="p-3"
                  :style="{
                    backgroundColor: selectedIndex === idx ? 'var(--bg)' : '#340826',
                    color: 'var(--ink)'
                  }"
                >
                  <div class="d-flex flex-wrap justify-content-between align-items-start gap-2">
                    <span class="fw-semibold">
                      <span style="color: var(--accent); margin-right: 0.5rem;">0{{ idx + 1 }}.</span>{{ item.text }}
                    </span>
                    <button
                      type="button"
                      class="taste-link border-0 bg-transparent p-0"
                      style="min-block-size: auto; font-size: var(--step-small);"
                      @click="selectedIndex = idx"
                    >
                      {{ selectedIndex === idx ? 'Đang xem cấu hình' : 'Xem cấu hình' }}
                    </button>
                  </div>
                  <p class="mt-2 mb-0" style="font-size: var(--step-body); color: #e2d5de;">
                    {{ item.detail }}
                  </p>
                </li>
              </ul>

              <div class="mt-5 d-flex flex-wrap align-items-center gap-4" data-reveal>
                <NuxtLink class="taste-link" to="/">
                  Trở về trang chính
                </NuxtLink>
                <NuxtLink class="taste-link" to="/about">
                  Xem so sánh với Vue.js
                </NuxtLink>
                <NuxtLink class="taste-btn" to="/#bai-4">
                  Tiếp theo: Bài 4 (Deploy) →
                </NuxtLink>
              </div>
            </div>

            <div class="col-12 col-lg-6 d-flex flex-column gap-4">
              <div data-ui data-reveal aria-label="Chi tiết cấu hình tương ứng">
                <div class="ui-head">
                  <span class="ui-title">Minh họa cấu hình Nuxt</span>
                  <span class="ui-label">Mục đang chọn</span>
                </div>
                <p class="mb-3" style="font-size: var(--step-body); color: var(--ink);">
                  {{ currentBenefit.text }}
                </p>
                <pre class="ui-code" style="margin-top: 0;"><code>{{ currentBenefit.snippet }}</code></pre>
              </div>

              <figure class="arch-frame shutter" data-reveal>
                <img
                  src="/images/spiral-staircase.jpg"
                  width="1920"
                  height="1440"
                  alt="Kiến trúc cầu thang xoắn đơn sắc thể hiện cấu trúc lặp có tổ chức"
                  loading="lazy"
                  decoding="async"
                />
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- White field: Real-world SSR & Static Deploy Readiness -->
    <section class="band-light" aria-labelledby="seo-readiness-heading">
      <div class="taste-wrap">
        <div class="container px-0">
          <div class="row g-5 align-items-center">
            <div class="col-12 col-lg-6">
              <figure class="arch-frame shutter" data-reveal>
                <img
                  src="/images/hyogo-prefectural-museum-of-art-spiral-staircase.jpg"
                  width="1920"
                  height="1420"
                  alt="Không gian sảnh bảo tàng với kết cấu bê tông hình vòng cung và ánh sáng tự nhiên"
                  loading="lazy"
                  decoding="async"
                />
              </figure>
            </div>

            <div class="col-12 col-lg-6" data-reveal>
              <h2 id="seo-readiness-heading" class="section-title mb-4">
                Sẵn sàng cho sản xuất
              </h2>
              <p class="mb-3" style="color: var(--field-2-ink);">
                Khi chạy lệnh biên dịch tĩnh cho Netlify, Nuxt dựng trước toàn bộ các tuyến trang gồm trang chủ, trang so sánh và trang lợi ích thành từng tệp HTML độc lập kèm siêu dữ liệu hoàn chỉnh.
              </p>
              <p class="mb-4" style="color: var(--field-2-muted);">
                Nhờ đó người dùng nhận nội dung tức thì mà vẫn giữ nguyên khả năng điều hướng không tải lại trang giữa các tuyến đường dẫn.
              </p>

              <div data-ui aria-label="Thông số đầu ra khi biên dịch Nuxt">
                <div class="ui-head">
                  <span class="ui-title">Build Output Summary</span>
                  <span class="ui-label">Netlify Static</span>
                </div>
                <div class="ui-grid">
                  <div class="ui-cell">
                    <div class="ui-label">Trang chủ</div>
                    <div class="ui-val">/index.html</div>
                  </div>
                  <div class="ui-cell">
                    <div class="ui-label">So sánh</div>
                    <div class="ui-val">/about/index.html</div>
                  </div>
                  <div class="ui-cell">
                    <div class="ui-label">Lợi ích</div>
                    <div class="ui-val">/benefits/index.html</div>
                  </div>
                  <div class="ui-cell">
                    <div class="ui-label">Lệnh build</div>
                    <div class="ui-val">npm run generate</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
