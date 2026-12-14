<script setup lang="ts">
import { computed, ref } from 'vue'
import { useHead } from '#app'
import { useReveal } from '~/composables/useReveal'

useHead({
  title: 'So sánh Nuxt.js và Vue.js | Lab 8 — Front End Framework'
})

useReveal()

const filterFocus = ref<'core' | 'all'>('core')

const comparisonRows = [
  {
    key: 'rendering',
    group: 'core',
    criteria: 'Rendering',
    nuxt: 'SSR (Server-Side Rendering)',
    vue: 'CSR (Client-Side Rendering)'
  },
  {
    key: 'routing',
    group: 'core',
    criteria: 'Routing',
    nuxt: 'Tự động thông qua Pages',
    vue: 'Cần cấu hình thủ công'
  },
  {
    key: 'state',
    group: 'core',
    criteria: 'Quản lý trạng thái',
    nuxt: 'Tích hợp dễ dàng với Vuex',
    vue: 'Cần cấu hình thêm'
  },
  {
    key: 'seo',
    group: 'deploy',
    criteria: 'SEO & Meta Tags',
    nuxt: 'Hỗ trợ sẵn useHead() và HTML từ server',
    vue: 'Phụ thuộc kết xuất JS phía trình duyệt'
  },
  {
    key: 'deploy',
    group: 'deploy',
    criteria: 'Triển khai Netlify',
    nuxt: 'Tự động build tĩnh hoặc SSR qua Nitro',
    vue: 'Đóng gói SPA vào thư mục dist'
  }
]

const visibleRows = computed(() => {
  if (filterFocus.value === 'all') return comparisonRows
  return comparisonRows.filter((row) => row.group === filterFocus.value)
})
</script>

<template>
  <div>
    <!-- Page Header (Dark field) -->
    <section class="band-dark" style="padding-block: clamp(3rem, 6vw, 5rem);" aria-labelledby="about-heading">
      <div class="taste-wrap">
        <div class="container-fluid px-0">
          <div class="row align-items-end g-4">
            <div class="col-12 col-lg-7">
              <h1 id="about-heading" class="hero-title lines">
                <span class="line"><span data-line style="--i: 0">So sánh Nuxt.js</span></span>
                <span class="line"><span data-line style="--i: 1">và Vue.js</span></span>
              </h1>
            </div>
            <div class="col-12 col-lg-5" data-load style="--d: 320ms">
              <p class="mb-4" style="color: var(--muted); max-width: 100%;">
                Đối chiếu trực tiếp cách Nuxt.js mở rộng Vue.js trong cơ chế kết xuất, định tuyến tự động qua Pages và quản lý trạng thái ứng dụng.
              </p>
              <div class="d-flex flex-wrap align-items-center gap-4">
                <NuxtLink class="taste-link" to="/">
                  ← Trở về trang chính
                </NuxtLink>
                <NuxtLink class="taste-btn" to="/benefits">
                  Tiếp theo: Lợi ích Nuxt.js →
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Bootstrap Responsive Table inside White Field -->
    <section class="band-light" aria-labelledby="table-heading">
      <div class="taste-wrap">
        <div class="container px-0">
          <div class="row g-4 align-items-center mb-4">
            <div class="col-12 col-md-7" data-reveal>
              <h2 id="table-heading" class="section-title">
                Bảng tiêu chí kỹ thuật
              </h2>
            </div>
            <div class="col-12 col-md-5 d-flex justify-content-md-end" data-reveal>
              <div data-ui style="max-width: fit-content; padding: 0.75rem 1rem;" aria-label="Lọc nhóm tiêu chí">
                <div class="ui-tab-row mb-0 border-bottom-0">
                  <button
                    type="button"
                    class="ui-tab"
                    :class="{ 'is-active': filterFocus === 'core' }"
                    @click="filterFocus = 'core'"
                  >
                    Chuẩn đề bài (3)
                  </button>
                  <button
                    type="button"
                    class="ui-tab"
                    :class="{ 'is-active': filterFocus === 'all' }"
                    @click="filterFocus = 'all'"
                  >
                    Mở rộng (5)
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div
            tabindex="0"
            role="region"
            aria-labelledby="compare-caption"
            class="table-wrapper"
            data-reveal
          >
            <table class="table taste-table">
              <caption id="compare-caption">
                Bảng so sánh kiến trúc giữa Nuxt.js và Vue.js
              </caption>
              <thead>
                <tr>
                  <th scope="col">Tiêu chí</th>
                  <th scope="col">Nuxt.js</th>
                  <th scope="col">Vue.js</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="row in visibleRows" :key="row.key">
                  <th scope="row">{{ row.criteria }}</th>
                  <td data-label="Nuxt.js">{{ row.nuxt }}</td>
                  <td data-label="Vue.js">{{ row.vue }}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="row g-4 mt-4 align-items-center">
            <div class="col-12 col-lg-6" data-reveal>
              <p style="color: var(--field-2-ink);">
                Khi xây dựng ứng dụng chỉ dùng Vue.js thuần, trình duyệt nhận về một khung HTML rỗng và phải tải toàn bộ gói JavaScript trước khi vẽ giao diện. Điều này phù hợp với công cụ nội bộ nhưng bất lợi cho tốc độ hiển thị đầu tiên và công cụ tìm kiếm.
              </p>
              <p style="color: var(--field-2-muted);">
                Ngược lại, Nuxt.js kết xuất sẵn nội dung ở phía máy chủ hoặc biên dịch trước thành tệp tĩnh để trang hiển thị ngay lập tức, đồng thời vẫn giữ nguyên trải nghiệm chuyển trang mượt mà của Vue Router.
              </p>
            </div>
            <div class="col-12 col-lg-6">
              <figure class="arch-frame shutter" data-reveal>
                <img
                  src="/images/hyogo-prefectural-museum-of-art-spiral-staircase.jpg"
                  width="1920"
                  height="1420"
                  alt="Cầu thang bê tông hình xoắn tại sảnh bảo tàng minh họa cho kiến trúc phân tầng"
                  loading="lazy"
                  decoding="async"
                />
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SSR vs CSR Payload Comparison (Dark Field) -->
    <section class="band-dark" aria-labelledby="payload-heading">
      <div class="taste-wrap">
        <div class="container-fluid px-0">
          <div class="row g-5 align-items-start">
            <div class="col-12 col-lg-6" data-reveal>
              <h2 id="payload-heading" class="section-title mb-4">
                Khác biệt trong phản hồi HTML
              </h2>
              <p class="mb-4" style="color: var(--muted);">
                Nhìn vào phản hồi đầu tiên từ máy chủ, sự khác biệt giữa Nuxt.js (SSR) và Vue.js (CSR) thể hiện rõ ngay trong mã nguồn HTML trả về cho trình duyệt.
              </p>
              <figure class="arch-frame shutter" data-reveal>
                <img
                  src="/images/spiral-staircase.jpg"
                  width="1920"
                  height="1440"
                  alt="Cấu trúc cầu thang xoắn đơn sắc nhìn dọc theo trục đứng"
                  loading="lazy"
                  decoding="async"
                />
              </figure>
            </div>

            <div class="col-12 col-lg-6 d-flex flex-column gap-4">
              <div data-ui data-reveal aria-label="Phản hồi HTML từ Nuxt SSR">
                <div class="ui-head">
                  <span class="ui-title">Nuxt.js (Server-Side Rendering)</span>
                  <span class="ui-label">HTML đầy đủ</span>
                </div>
                <div class="ui-grid">
                  <div class="ui-cell">
                    <div class="ui-label">Định tuyến</div>
                    <div class="ui-val">Tự động (Pages)</div>
                  </div>
                  <div class="ui-cell">
                    <div class="ui-label">Trạng thái</div>
                    <div class="ui-val">Vuex / Pinia</div>
                  </div>
                </div>
                <pre class="ui-code"><code>&lt;div id="__nuxt"&gt;
  &lt;h1&gt;So sánh Nuxt.js và Vue.js&lt;/h1&gt;
  &lt;table class="table"&gt;...&lt;/table&gt;
&lt;/div&gt;</code></pre>
              </div>

              <div data-ui data-reveal aria-label="Phản hồi HTML từ Vue CSR">
                <div class="ui-head">
                  <span class="ui-title">Vue.js (Client-Side Rendering)</span>
                  <span class="ui-label">Chờ JS thực thi</span>
                </div>
                <div class="ui-grid">
                  <div class="ui-cell">
                    <div class="ui-label">Định tuyến</div>
                    <div class="ui-val">Cấu hình thủ công</div>
                  </div>
                  <div class="ui-cell">
                    <div class="ui-label">Trạng thái</div>
                    <div class="ui-val">Cài đặt bổ sung</div>
                  </div>
                </div>
                <pre class="ui-code"><code>&lt;div id="app"&gt;&lt;/div&gt;
&lt;script type="module" src="/src/main.js"&gt;&lt;/script&gt;</code></pre>
              </div>

              <div class="d-flex flex-wrap align-items-center gap-4 pt-2" data-reveal>
                <NuxtLink class="taste-link" to="/">
                  ← Trở về trang chính
                </NuxtLink>
                <NuxtLink class="taste-btn" to="/benefits">
                  Tiếp theo: Lợi ích Nuxt.js →
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
