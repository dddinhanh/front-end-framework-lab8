<script setup lang="ts">
import { computed, onMounted, onBeforeUnmount, ref } from 'vue'
import { useRoute, useRouter } from '#app'

const route = useRoute()
const router = useRouter()

const renderMode = ref<'SSR' | 'SPA'>('SSR')
const viewportWidth = ref(1440)
const bodyBgHex = ref('#0d060b')

const routeMap = [
  { path: '/', file: 'app/pages/index.vue', label: 'Trang chủ' },
  { path: '/about', file: 'app/pages/about.vue', label: 'So sánh' },
  { path: '/benefits', file: 'app/pages/benefits.vue', label: 'Lợi ích' }
]

const activeEntry = computed(() => {
  return routeMap.find((r) => r.path === route.path) ?? routeMap[0]
})

const modeSummary = computed(() => {
  if (renderMode.value === 'SSR') {
    return {
      pipeline: 'Server-Side Rendering (Nitro)',
      payload: 'HTML dựng sẵn + Hydration',
      seo: 'Đầy đủ thẻ meta từ server',
      snippet: `<!-- app/app.vue -->\n<template>\n  <NuxtPage />\n</template>`
    }
  }
  return {
    pipeline: 'Single Page Application (CSR)',
    payload: 'Client Navigation qua <NuxtLink>',
    seo: 'Cập nhật động qua useHead()',
    snippet: `<NuxtLink to="${activeEntry.value.path}">\n  ${activeEntry.value.label}\n</NuxtLink>`
  }
})

function updateTelemetry() {
  viewportWidth.value = window.innerWidth
  const raw = getComputedStyle(document.body).backgroundColor
  const m = raw.match(/\d+/g)
  if (m && m.length >= 3) {
    const hex = m
      .slice(0, 3)
      .map((n) => Number(n).toString(16).padStart(2, '0')) // taste-skill-ignore
      .join('')
    bodyBgHex.value = `#${hex}`
  }
}

onMounted(() => {
  updateTelemetry()
  window.addEventListener('resize', updateTelemetry)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', updateTelemetry)
})
</script>

<template>
  <div data-ui aria-label="Trình kiểm tra định tuyến và chế độ kết xuất Nuxt">
    <div class="ui-head">
      <span class="ui-title">Nuxt Page &amp; Render Inspector</span>
      <span class="ui-label">{{ bodyBgHex }} · {{ viewportWidth }}px</span>
    </div>

    <div class="ui-tab-row" role="tablist" aria-label="Chọn tuyến trang Nuxt">
      <button
        v-for="item in routeMap"
        :key="item.path"
        type="button"
        role="tab"
        :aria-selected="route.path === item.path"
        class="ui-tab"
        :class="{ 'is-active': route.path === item.path }"
        @click="router.push(item.path)"
      >
        {{ item.path }} ({{ item.label }})
      </button>
    </div>

    <div class="ui-tab-row" role="group" aria-label="Mô phỏng chế độ kết xuất">
      <button
        type="button"
        class="ui-tab"
        :class="{ 'is-active': renderMode === 'SSR' }"
        @click="renderMode = 'SSR'"
      >
        Chế độ SSR
      </button>
      <button
        type="button"
        class="ui-tab"
        :class="{ 'is-active': renderMode === 'SPA' }"
        @click="renderMode = 'SPA'"
      >
        Chế độ SPA
      </button>
    </div>

    <div class="ui-grid">
      <div class="ui-cell">
        <div class="ui-label">Route hiện tại</div>
        <div class="ui-val">{{ activeEntry.path }}</div>
      </div>
      <div class="ui-cell">
        <div class="ui-label">Tệp nguồn Pages</div>
        <div class="ui-val">{{ activeEntry.file }}</div>
      </div>
      <div class="ui-cell">
        <div class="ui-label">Cơ chế kết xuất</div>
        <div class="ui-val">{{ modeSummary.pipeline }}</div>
      </div>
      <div class="ui-cell">
        <div class="ui-label">Chiến lược SEO</div>
        <div class="ui-val">{{ modeSummary.seo }}</div>
      </div>
    </div>

    <pre class="ui-code"><code>{{ modeSummary.snippet }}</code></pre>
  </div>
</template>
