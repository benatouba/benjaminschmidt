<script setup lang="ts">
import { useI18n } from "vue-i18n";

import profilePhotoSmall from "@/assets/cv-profile-pro-256.webp";
import profilePhoto from "@/assets/cv-profile-pro-384.webp";
import AppIcon from "@/components/ui/AppIcon.vue";
import { useLocalizedPath } from "@/composables/useLocalizedPath";
import { EXTERNAL_PROFILES } from "@/data/identity";

import type { ProfileInfo } from "@/types/site";

const props = defineProps<{
  profile: ProfileInfo;
}>();

const { t } = useI18n({ useScope: "global" });
const { localizedPath } = useLocalizedPath();

const academicLinks = [
  {
    label: "ORCID",
    href: EXTERNAL_PROFILES.orcid,
    icon: "mdi-account-badge-outline",
  },
  {
    label: "Google Scholar",
    href: EXTERNAL_PROFILES.googleScholar,
    icon: "mdi-school-outline",
  },
  {
    label: "GitHub",
    href: EXTERNAL_PROFILES.github,
    icon: "mdi-github",
  },
  {
    label: "LinkedIn",
    href: EXTERNAL_PROFILES.linkedin,
    icon: "mdi-linkedin",
  },
];

const profilePhotoSrcset = `${profilePhotoSmall} 256w, ${profilePhoto} 384w`;
</script>

<template>
  <section id="about" class="section-anchor hero-section">
    <div class="app-container hero-grid">
      <div class="hero-copy">
        <p class="eyebrow">{{ t("hero.eyebrow") }}</p>
        <h1 class="hero-title">{{ props.profile.name }}</h1>
        <p class="hero-headline">{{ props.profile.headline }}</p>
        <p class="hero-summary">{{ props.profile.summary }}</p>

        <div class="hero-actions">
          <RouterLink :to="localizedPath('/cv')" class="btn btn--primary">
            <AppIcon icon="mdi-file-account-outline" size="17" />
            {{ t("hero.openCv") }}
          </RouterLink>
          <RouterLink :to="localizedPath('/publications')" class="btn btn--outlined">
            <AppIcon icon="mdi-file-document-outline" size="17" />
            {{ t("hero.viewPublications") }}
          </RouterLink>
          <RouterLink :to="localizedPath('/contact')" class="btn btn--text">
            {{ t("hero.contactMe") }}
            <AppIcon icon="mdi-arrow-right" size="15" />
          </RouterLink>
        </div>

        <div class="profile-links">
          <a
            v-for="link in academicLinks"
            :key="link.label"
            :href="link.href"
            class="profile-link-chip"
            target="_blank"
            rel="noopener noreferrer"
          >
            <AppIcon :icon="link.icon" size="15" />
            <span>{{ link.label }}</span>
          </a>
        </div>
      </div>

      <aside class="hero-portrait-card" :aria-label="props.profile.name">
        <div class="photo-frame">
          <img
            :src="profilePhoto"
            :srcset="profilePhotoSrcset"
            sizes="(max-width: 560px) 136px, (max-width: 860px) 152px, 210px"
            :alt="props.profile.name"
            width="384"
            height="384"
            fetchpriority="high"
            decoding="async"
            class="profile-photo"
          />
        </div>

        <div class="portrait-meta">
          <p class="portrait-location">
            <AppIcon icon="mdi-map-marker-outline" size="15" />
            <span>{{ props.profile.location }}</span>
          </p>
          <p class="portrait-availability">{{ t("hero.availability") }}</p>
        </div>

        <div class="toolkit-block">
          <p class="toolkit-heading">{{ t("hero.coreStrengths") }}</p>
          <div class="toolkit-chips">
            <span
              v-for="skill in props.profile.skills.slice(0, 10)"
              :key="skill"
              class="skill-chip"
            >
              {{ skill }}
            </span>
          </div>
        </div>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.hero-section {
  padding-block: clamp(2.4rem, 5vw, 4.2rem) clamp(2.2rem, 4.5vw, 3.6rem);
}

.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(260px, 0.78fr);
  gap: clamp(1.75rem, 4vw, 3rem);
  align-items: center;
}

.hero-copy {
  min-width: 0;
}

.eyebrow {
  margin: 0;
  font-size: 0.76rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--primary);
}

.hero-title {
  margin: 0.65rem 0 0;
  font-family: var(--font-display);
  font-size: clamp(2.1rem, 4.2vw, 3.05rem);
  font-weight: 700;
  line-height: 1.12;
  letter-spacing: -0.02em;
  color: var(--page-text);
  text-wrap: balance;
}

.hero-headline {
  margin: 0.7rem 0 0;
  font-size: clamp(1.05rem, 1.6vw, 1.24rem);
  font-weight: 600;
  line-height: 1.4;
  color: var(--primary);
}

.hero-summary {
  margin: 1rem 0 0;
  max-width: 60ch;
  font-size: 1rem;
  line-height: 1.75;
  color: var(--page-text-muted);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.65rem;
  margin-top: 1.5rem;
}

.profile-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1.2rem;
  padding-top: 1.15rem;
  border-top: 1px solid var(--border-color);
}

.profile-link-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.38rem;
  padding: 0.36rem 0.7rem;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--page-text-muted);
  text-decoration: none;
  background: var(--surface);
  border: 1px solid var(--border-color);
  border-radius: 999px;
  transition:
    color 0.15s ease,
    border-color 0.15s ease,
    background-color 0.15s ease;
}

.profile-link-chip:hover {
  color: var(--primary);
  border-color: var(--primary-border);
  background: var(--primary-muted);
}

.hero-portrait-card {
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
  padding: 1.35rem;
  background: var(--surface);
  border: 1px solid var(--border-color);
  border-radius: 16px;
  box-shadow: 0 8px 28px var(--shadow-color);
}

.photo-frame {
  display: flex;
  justify-content: center;
}

.profile-photo {
  width: min(210px, 100%);
  height: auto;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  border-radius: 14px;
  border: 1px solid var(--border-color);
  display: block;
}

.portrait-meta {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding-top: 0.85rem;
  border-top: 1px solid var(--border-color);
}

.portrait-location {
  margin: 0;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--page-text);
}

.portrait-location .app-icon {
  color: var(--primary);
}

.portrait-availability {
  margin: 0;
  font-size: 0.82rem;
  line-height: 1.5;
  color: var(--page-text-muted);
}

.toolkit-block {
  padding-top: 0.85rem;
  border-top: 1px solid var(--border-color);
}

.toolkit-heading {
  margin: 0;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.11em;
  text-transform: uppercase;
  color: var(--primary);
}

.toolkit-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-top: 0.6rem;
}

.skill-chip {
  display: inline-flex;
  align-items: center;
  padding: 0.2rem 0.55rem;
  font-size: 0.74rem;
  font-weight: 600;
  color: var(--page-text-muted);
  background: var(--chip-bg);
  border: 1px solid var(--border-color);
  border-radius: 999px;
}

@media (width <= 860px) {
  .hero-grid {
    grid-template-columns: 1fr;
    gap: 1.75rem;
  }

  .hero-portrait-card {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: start;
    gap: 1rem 1.25rem;
  }

  .photo-frame {
    grid-row: span 2;
  }

  .profile-photo {
    width: 152px;
  }

  .portrait-meta {
    padding-top: 0;
    border-top: none;
  }
}

@media (width <= 560px) {
  .hero-portrait-card {
    grid-template-columns: 1fr;
  }

  .photo-frame {
    justify-content: flex-start;
  }

  .profile-photo {
    width: 136px;
  }
}
</style>
