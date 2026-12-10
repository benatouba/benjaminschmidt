<script setup lang="ts">
import PageBackground from "@/components/layout/PageBackground.vue";
import ScrollToTop from "@/components/layout/ScrollToTop.vue";
import SiteFooter from "@/components/layout/SiteFooter.vue";
import SiteHeader from "@/components/layout/SiteHeader.vue";
import { useSiteContent } from "@/composables/useSiteContent";

const content = useSiteContent();
</script>

<template>
  <div class="app-shell">
    <PageBackground />

    <SiteHeader
      :name="content.profile.name"
      :headline="content.profile.headline"
      :nav-items="content.navItems"
    />

    <main id="main-content" class="app-main">
      <RouterView v-slot="{ Component, route }">
        <Transition name="page-fade" mode="out-in">
          <div :key="route.fullPath">
            <component :is="Component" />
          </div>
        </Transition>
      </RouterView>
    </main>

    <SiteFooter />
    <ScrollToTop />
  </div>
</template>

<style scoped>
.app-shell {
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
}

.app-main {
  flex: 1 0 auto;
}
</style>
