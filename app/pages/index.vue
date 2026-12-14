<script setup lang="ts">
import { computed, ref } from 'vue'
import { useHead, useRuntimeConfig } from '#app'
import { useReveal } from '~/composables/useReveal'

useHead({
  title: 'Giới thiệu về Nuxt.js | Lab 8 — Front End Framework'
})

useReveal()

const config = useRuntimeConfig()
const activeNoteKey = ref('app')
const repoSlug = ref('nuxt-lab8')
const copiedFeedback = ref(false)

const projectNodes = [
  {
    key: 'app',
    path: 'app/app.vue',
    noteTitle: 'Tệp gốc App.vue',
    noteBody: 'Nhúng component <NuxtPage /> để Nuxt tự động nạp trang theo URL hiện tại.'
  },
  {
    key: 'index',
    path: 'app/pages/index.vue',
    noteTitle: 'Trang chủ mặc định',
    noteBody: 'Tự động ánh xạ vào đường dẫn gốc / mà không cần khai báo router thủ công.'
  },
  {
    key: 'about',
    path: 'app/pages/about.vue',
    noteTitle: 'Trang so sánh /about',
    noteBody: 'Trình bày bảng đối chiếu Rendering, Routing và State giữa Nuxt.js và Vue.js.'
  },
  {
    key: 'benefits',
    path: 'app/pages/benefits.vue',
    noteTitle: 'Trang lợi ích /benefits',
    noteBody: 'Tổng hợp năm ưu điểm nổi bật của Nuxt.js về hiệu suất SSR và SEO.'
  },
  {
    key: 'config',
    path: 'nuxt.config.ts',
    noteTitle: 'Cấu hình Bootstrap',
    noteBody: 'Khai báo CSS Bootstrap 5, font chữ và thẻ meta cho toàn bộ ứng dụng.'
  },
  {
    key: 'netlify',
    path: 'netlify.toml',
    noteTitle: 'Triển khai Netlify',
    noteBody: 'Chỉ định lệnh npm run generate và thư mục phát hành .output/public.'
  }
]

const cleanRepoSlug = computed(() => {
  const cleaned = repoSlug.value.trim().replace(/[^a-zA-Z0-9._-]/g, '-')
  return cleaned || 'nuxt-lab8'
})

const deployCommands = computed(() => {
  return [
    'git init',
    'git add .',
    'git commit -m "Initial commit"',
    `git remote add origin https://github.com/username/${cleanRepoSlug.value}.git`,
    'git branch -M main',
    'git push -u origin main'
  ].join('\n')
})

async function copyCommands() {
  if (typeof navigator !== 'undefined' && navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(deployCommands.value)
      copiedFeedback.value = true
      setTimeout(() => {
        copiedFeedback.value = false
      }, 2400)
      return
    } catch {
      // fallback silently if clipboard unavailable
    }
  }
  copiedFeedback.value = true
  setTimeout(() => {
    copiedFeedback.value = false
  }, 2400)
}
</script>

<template>
  <div>
    <!-- Hero: Two-tone vertical split ("Control that reads the page") -->
    <section id="bai-1" class="hero-split" aria-labelledby="hero-heading">
      <div class="hero-left">
        <h1 id="hero-heading" class="hero-title lines">
          <span class="line"><span data-line style="--i: 0">Giới thiệu</span></span>
          <span class="line"><span data-line style="--i: 1">về Nuxt.js</span></span>
        </h1>

        <p data-load style="font-size: var(--step-body); max-width: 46ch; color: var(--muted); --d: 360ms;">
          Nuxt.js là một framework mạnh mẽ cho Vue.js, giúp phát triển ứng dụng SSR (Server-Side Rendering) và SPA (Single Page Application) một cách dễ dàng.
        </p>

        <p data-load style="font-size: var(--step-body); max-width: 46ch; color: var(--ink); --d: 410ms;">
          Hãy tìm hiểu thêm về
          <NuxtLink class="taste-link" to="/about">So sánh Nuxt.js và Vue.js</NuxtLink>
          hoặc các
          <NuxtLink class="taste-link" to="/benefits">Lợi ích của Nuxt.js</NuxtLink>.
        </p>

        <div class="d-flex flex-wrap align-items-center gap-4" data-load style="--d: 460ms">
          <NuxtLink class="taste-btn" to="/about">
            Tiếp theo: Bài 2 (about.vue) →
          </NuxtLink>
          <NuxtLink class="taste-link" to="/#bai-4">
            Đi tới Bài 4: Đẩy GitHub &amp; Netlify
          </NuxtLink>
        </div>
      </div>

      <div class="hero-right">
        <RouteInspector />
      </div>
    </section>

    <!-- Section 1: Lead line over four columns (intro — Đầy đủ các bài theo đề) -->
    <section class="band-dark" aria-label="Tổng hợp đầy đủ các bài Lab 8">
      <div class="taste-wrap">
        <div class="container px-0">
          <p class="lead-copy mb-5" style="max-width: 56ch;" data-reveal>
            Toàn bộ bài thực hành Nuxt.js gồm đầy đủ Bài 1 (cài đặt và trang chủ), Bài 2 (cấu hình định tuyến với Bootstrap qua hai trang about.vue và benefits.vue) và Bài 4 (GitHub, Netlify và biến môi trường).
          </p>

          <div class="row g-4 pt-3">
            <div class="col-12 col-sm-6 col-lg-3" data-reveal>
              <p>
                <strong style="color: var(--ink);">Bài 1: Cài đặt Nuxt.js.</strong>
                <span style="color: var(--muted);"> Khởi tạo dự án Nuxt, nhúng component NuxtPage trong app.vue và xây dựng trang chính index.vue giới thiệu tổng quan về SSR và SPA.</span>
              </p>
              <NuxtLink class="taste-link mt-2" to="/#structure-heading">Xem cấu trúc Bài 1</NuxtLink>
            </div>
            <div class="col-12 col-sm-6 col-lg-3" data-reveal>
              <p>
                <strong style="color: var(--ink);">Bài 2: Trang about.vue.</strong>
                <span style="color: var(--muted);"> Cấu hình tuyến đường /about với bảng Bootstrap so sánh trực tiếp Rendering, Routing và Quản lý trạng thái giữa Nuxt.js và Vue.js.</span>
              </p>
              <NuxtLink class="taste-link mt-2" to="/about">Mở Bài 2 (about.vue)</NuxtLink>
            </div>
            <div class="col-12 col-sm-6 col-lg-3" data-reveal>
              <p>
                <strong style="color: var(--ink);">Bài 2: Trang benefits.vue.</strong>
                <span style="color: var(--muted);"> Cấu hình tuyến đường /benefits trình bày năm lợi ích cốt lõi của Nuxt.js về hiệu suất SSR/CSR, SEO và điều hướng qua lại.</span>
              </p>
              <NuxtLink class="taste-link mt-2" to="/benefits">Mở Bài 2 (benefits.vue)</NuxtLink>
            </div>
            <div class="col-12 col-sm-6 col-lg-3" data-reveal>
              <p>
                <strong style="color: var(--ink);">Bài 4: GitHub &amp; Netlify.</strong>
                <span style="color: var(--muted);"> Đẩy mã nguồn lên kho GitHub, cấu hình netlify.toml phát hành tĩnh và thiết lập biến môi trường qua runtimeConfig.</span>
              </p>
              <NuxtLink class="taste-link mt-2" to="/#bai-4">Mở Bài 4 (Deploy)</NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 2: White middle field (Architectural split + contrast) -->
    <section class="band-light" aria-labelledby="structure-heading">
      <div class="taste-wrap">
        <div class="container-fluid px-0">
          <div class="row align-items-center g-5">
            <div class="col-12 col-lg-6" data-reveal>
              <h2 id="structure-heading" class="section-title mb-4">
                Cấu trúc Pages và NuxtPage
              </h2>
              <p class="mb-3" style="color: var(--field-2-ink);">
                Ở bước khởi tạo, tệp gốc app.vue chỉ cần đặt thành phần NuxtPage làm điểm neo. Mọi trang con đặt trong thư mục pages sẽ tự động được nạp đúng vị trí khi người dùng truy cập đường dẫn tương ứng.
              </p>
              <p class="mb-4" style="color: var(--field-2-muted);">
                Nhờ cấu trúc đồng nhất này, nhóm phát triển có thể mở rộng từ trang giới thiệu cơ bản sang hệ thống nhiều trang mà không làm phình tệp cấu hình định tuyến.
              </p>
              <div class="d-flex flex-wrap align-items-center gap-4">
                <NuxtLink class="taste-btn taste-btn-dark" to="/about">
                  Xem bảng so sánh chi tiết
                </NuxtLink>
                <NuxtLink class="taste-link" style="color: var(--field-2-ink);" to="/benefits">
                  Xem năm lợi ích chính
                </NuxtLink>
              </div>
            </div>

            <div class="col-12 col-lg-6">
              <figure class="arch-frame shutter" data-reveal>
                <img
                  src="/images/hyogo-prefectural-museum-of-art-spiral-staircase.jpg"
                  width="1920"
                  height="1420"
                  class="photo-drift"
                  alt="Cầu thang xoắn bằng bê tông kiến trúc hiện đại dẫn xuống sảnh bảo tàng"
                  loading="lazy"
                  decoding="async"
                />
              </figure>
              <p class="arch-caption" style="color: var(--field-2-muted);">
                Cấu trúc phân tầng rõ ràng của dự án Nuxt tương đồng với nhịp dẫn hướng kiến trúc theo từng lớp.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 3: Plum field with interactive panel + margin notes -->
    <section class="band-plum" aria-labelledby="routing-map-heading">
      <div class="taste-wrap">
        <div class="container-fluid px-0">
          <div class="row g-5 align-items-start">
            <div class="col-12 col-lg-4" data-reveal>
              <h2 id="routing-map-heading" class="section-title mb-4">
                Bản đồ tệp trong Lab 8
              </h2>
              <div class="d-flex flex-column gap-4">
                <button
                  v-for="item in projectNodes.slice(0, 3)"
                  :key="item.key"
                  type="button"
                  class="text-start border-0 bg-transparent p-0"
                  style="cursor: pointer;"
                  @mouseenter="activeNoteKey = item.key"
                  @focus="activeNoteKey = item.key"
                  @click="activeNoteKey = item.key"
                >
                  <span
                    class="d-block fw-semibold mb-1"
                    :style="{ color: activeNoteKey === item.key ? 'var(--accent)' : 'var(--ink)' }"
                  >
                    {{ item.noteTitle }}
                  </span>
                  <span class="d-block" style="font-size: var(--step-small); color: #e2d5de;">
                    {{ item.noteBody }}
                  </span>
                </button>
              </div>
            </div>

            <div class="col-12 col-lg-4 d-flex justify-content-center" data-reveal>
              <div data-ui aria-label="Cấu trúc cây thư mục Nuxt Lab 8">
                <div class="ui-head">
                  <span class="ui-title">Sơ đồ tệp dự án</span>
                  <span class="ui-label">Nuxt 4</span>
                </div>
                <div class="d-flex flex-column gap-2">
                  <button
                    v-for="item in projectNodes"
                    :key="item.key"
                    type="button"
                    class="ui-cell text-start"
                    :style="{
                      borderColor: activeNoteKey === item.key ? 'var(--accent)' : '#2e1928',
                      cursor: 'pointer'
                    }"
                    @click="activeNoteKey = item.key"
                  >
                    <div class="ui-val" style="font-size: var(--step-small);">
                      <code>{{ item.path }}</code>
                    </div>
                    <div class="ui-label" style="margin-bottom: 0; margin-top: 0.2rem;">
                      {{ item.noteTitle }}
                    </div>
                  </button>
                </div>
              </div>
            </div>

            <div class="col-12 col-lg-4" data-reveal>
              <div class="d-flex flex-column gap-4 mt-lg-5">
                <button
                  v-for="item in projectNodes.slice(3)"
                  :key="item.key"
                  type="button"
                  class="text-start border-0 bg-transparent p-0"
                  style="cursor: pointer;"
                  @mouseenter="activeNoteKey = item.key"
                  @focus="activeNoteKey = item.key"
                  @click="activeNoteKey = item.key"
                >
                  <span
                    class="d-block fw-semibold mb-1"
                    :style="{ color: activeNoteKey === item.key ? 'var(--accent)' : 'var(--ink)' }"
                  >
                    {{ item.noteTitle }}
                  </span>
                  <span class="d-block" style="font-size: var(--step-small); color: #e2d5de;">
                    {{ item.noteBody }}
                  </span>
                </button>
              </div>

              <figure class="arch-frame shutter mt-4" data-reveal>
                <img
                  src="/images/spiral-staircase.jpg"
                  width="1920"
                  height="1440"
                  alt="Góc nhìn từ dưới lên theo trục xoắn ốc của cầu thang bê tông đơn sắc"
                  loading="lazy"
                  decoding="async"
                />
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 4: CTA — Bài 4 Đẩy Code lên GitHub, Kết nối Netlify & Biến môi trường -->
    <section id="bai-4" class="band-dark" aria-labelledby="deploy-heading">
      <div class="taste-wrap">
        <div class="container-fluid px-0">
          <div class="row g-5 align-items-start">
            <div class="col-12 col-lg-7" data-reveal>
              <h2 id="deploy-heading" class="section-title mb-4">
                Bài 4: Đẩy GitHub và Netlify
              </h2>
              <form class="sentence-form" @submit.prevent="copyCommands">
                <span>Đẩy kho</span>
                <input
                  v-model="repoSlug"
                  type="text"
                  class="sentence-input"
                  aria-label="Tên repository GitHub của bạn"
                  placeholder="nuxt-lab8"
                />
                <span>lên GitHub và</span>
                <button type="submit" class="sentence-submit">
                  {{ copiedFeedback ? 'đã chép' : 'triển khai' }}
                </button>
              </form>
              <p class="mt-4" style="color: var(--muted);">
                Hoàn thành đủ ba yêu cầu của Bài 4: tạo kho lưu trữ GitHub và đẩy mã nguồn lên nhánh main, kết nối Netlify để build tự động qua netlify.toml, và khai báo biến môi trường trong Site configuration.
              </p>

              <ol class="mt-4 d-flex flex-column gap-2 ps-3" style="color: var(--ink);">
                <li>Tạo kho lưu trữ mới trên GitHub và đẩy mã nguồn dự án Nuxt.js bằng các lệnh Git bên phải.</li>
                <li>Trên Netlify, chọn Import an existing project, liên kết kho GitHub với Build command <code>npm run generate</code> và Publish directory <code>.output/public</code>.</li>
                <li>Vào mục Environment variables trên Netlify để thiết lập <code>NUXT_PUBLIC_APP_NAME</code> và <code>NUXT_PUBLIC_DEPLOY_PLATFORM</code> theo tệp <code>.env.example</code>.</li>
              </ol>

              <div class="mt-4 d-flex flex-wrap align-items-center gap-4">
                <NuxtLink class="taste-link" to="/benefits">
                  ← Bài trước: Bài 2 (benefits.vue)
                </NuxtLink>
                <NuxtLink class="taste-btn" to="/#bai-1">
                  Về lại Bài 1: Trang chủ
                </NuxtLink>
              </div>
            </div>

            <div class="col-12 col-lg-5" data-reveal>
              <div data-ui aria-label="Lệnh Git, cấu hình Netlify và biến môi trường">
                <div class="ui-head">
                  <span class="ui-title">Git, Netlify &amp; Environment Variables</span>
                  <span class="ui-label">Bài 4 (5 điểm)</span>
                </div>
                <pre class="ui-code" style="margin-top: 0;"><code>{{ deployCommands }}</code></pre>
                <div class="ui-grid mt-3">
                  <div class="ui-cell">
                    <div class="ui-label">Build Command</div>
                    <div class="ui-val" style="font-size: var(--step-small);">
                      <code>npm run generate</code>
                    </div>
                  </div>
                  <div class="ui-cell">
                    <div class="ui-label">Publish Directory</div>
                    <div class="ui-val" style="font-size: var(--step-small);">
                      <code>.output/public</code>
                    </div>
                  </div>
                  <div class="ui-cell">
                    <div class="ui-label">NUXT_PUBLIC_APP_NAME</div>
                    <div class="ui-val" style="font-size: var(--step-small);">
                      {{ config.public.appName }}
                    </div>
                  </div>
                  <div class="ui-cell">
                    <div class="ui-label">NUXT_PUBLIC_DEPLOY_PLATFORM</div>
                    <div class="ui-val" style="font-size: var(--step-small);">
                      {{ config.public.deployPlatform }}
                    </div>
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
