<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'

const headerRef = ref<HTMLElement | null>(null)
const innerRef = ref<HTMLElement | null>(null)
const menuRef = ref<HTMLElement | null>(null)
const isWide = ref(true)
const isMeasuring = ref(false)
let observer: ResizeObserver | null = null
let lastCollapsedWidth = 0

function syncLayout() {
  const header = headerRef.value
  const inner = innerRef.value
  const menu = menuRef.value
  if (!header || !inner || !menu) return

  const wasOpen = menu.matches(':popover-open')
  isMeasuring.value = true
  isWide.value = true

  requestAnimationFrame(() => {
    const fits = inner.scrollWidth <= inner.clientWidth
    isWide.value = fits

    if (fits) {
      menu.removeAttribute('popover')
    } else {
      menu.setAttribute('popover', 'auto')
      if (wasOpen && typeof menu.showPopover === 'function') {
        try {
          menu.showPopover()
        } catch {
          // ignore if already open
        }
      }
      lastCollapsedWidth = header.clientWidth
    }

    requestAnimationFrame(() => {
      isMeasuring.value = false
    })
  })
}

function closeMenuIfCollapsed() {
  const menu = menuRef.value
  if (!isWide.value && menu && typeof menu.hidePopover === 'function') {
    try {
      menu.hidePopover()
    } catch {
      // ignore if closed
    }
  }
}

onMounted(() => {
  syncLayout()
  if (typeof ResizeObserver !== 'undefined' && headerRef.value) {
    observer = new ResizeObserver((entries) => {
      const w = entries[0]?.contentRect.width ?? 0
      if (isWide.value || w > lastCollapsedWidth) {
        syncLayout()
      }
    })
    observer.observe(headerRef.value)
    if (menuRef.value) observer.observe(menuRef.value)
  }
})

onBeforeUnmount(() => {
  observer?.disconnect()
})
</script>

<template>
  <header
    ref="headerRef"
    class="site-header"
    :class="{ 'is-wide': isWide, 'is-measuring': isMeasuring }"
  >
    <div ref="innerRef" class="header-inner">
      <NuxtLink class="site-logo" to="/">
        <span class="site-logo-mark" aria-hidden="true"></span>
        <span>Nuxt.js Lab 8</span>
      </NuxtLink>

      <nav class="site-nav" aria-label="Điều hướng chính">
        <button
          class="menu-button"
          type="button"
          popovertarget="site-menu"
          popovertargetaction="toggle"
          aria-controls="site-menu"
        >
          <span>Menu</span>
        </button>

        <ul id="site-menu" ref="menuRef" class="site-menu" :popover="isWide ? undefined : 'auto'">
          <li>
            <NuxtLink class="nav-link-item" to="/" @click="closeMenuIfCollapsed">
              Bài 1: Trang chủ
            </NuxtLink>
          </li>
          <li>
            <NuxtLink class="nav-link-item" to="/about" @click="closeMenuIfCollapsed">
              Bài 2: So sánh
            </NuxtLink>
          </li>
          <li>
            <NuxtLink class="nav-link-item" to="/benefits" @click="closeMenuIfCollapsed">
              Bài 2: Lợi ích
            </NuxtLink>
          </li>
          <li>
            <NuxtLink class="taste-btn" to="/#bai-4" @click="closeMenuIfCollapsed">
              Bài 4: GitHub &amp; Netlify
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>
