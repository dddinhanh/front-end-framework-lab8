import { onMounted, onBeforeUnmount } from 'vue'

export function useReveal() {
  let io: IntersectionObserver | null = null

  onMounted(() => {
    const targets = document.querySelectorAll('[data-reveal], .shutter')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      targets.forEach((el) => el.classList.add('is-in'))
      return
    }

    if (typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('is-in'))
      return
    }

    io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            io?.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    )

    targets.forEach((el) => io?.observe(el))
  })

  onBeforeUnmount(() => {
    io?.disconnect()
  })
}
