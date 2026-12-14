<template>
  <div>
    <a class="skip-link" href="#main-content">Chuyển tới nội dung chính</a>
    <NuxtRouteAnnouncer />
    <SiteHeader />
    <main id="main-content" tabindex="-1">
      <NuxtPage />
    </main>
    <SiteFooter />
  </div>
</template>
