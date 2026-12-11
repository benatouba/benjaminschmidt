<script setup lang="ts">
import { useI18n } from "vue-i18n";

import AppIcon from "@/components/ui/AppIcon.vue";
import { EXTERNAL_PROFILES } from "@/data/identity";
import type {
  CareerStage,
  CertificationEntry,
  EducationEntry,
  HonorEntry,
  ImpactHighlight,
  ProfileInfo,
  ResearchCollaboration,
  SkillGroup,
} from "@/types/site";

const props = withDefaults(
  defineProps<{
    profile: ProfileInfo;
    highlights: ImpactHighlight[];
    appointments: CareerStage[];
    education: EducationEntry[];
    honors: HonorEntry[];
    certifications: CertificationEntry[];
    skillGroups?: SkillGroup[];
    collaborations: ResearchCollaboration[];
    showHeading?: boolean;
  }>(),
  {
    skillGroups: () => [],
    showHeading: true,
  },
);

const { t } = useI18n({ useScope: "global" });

const printCv = () => {
  if (typeof window !== "undefined" && typeof window.print === "function") {
    window.print();
  }
};
</script>

<template>
  <section id="cv" class="section-block section-anchor">
    <div class="app-container">
      <div v-if="props.showHeading" class="section-heading">
        <div class="cv-heading-row">
          <div class="cv-heading-copy">
            <p class="kicker">{{ t("cv.kicker") }}</p>
            <h1 class="cv-page-title">{{ t("cv.heading") }}</h1>
            <p class="section-copy">{{ t("cv.copy") }}</p>
          </div>
          <button type="button" class="btn btn--primary cv-print-btn" @click="printCv">
            <AppIcon icon="mdi-printer-outline" size="18" />
            {{ t("cv.printPdf") }}
          </button>
        </div>
      </div>

      <div class="cv-summary-card">
        <div>
          <p class="summary-kicker">{{ t("cv.profileTitle") }}</p>
          <h2 class="summary-name">{{ profile.name }}</h2>
          <p class="summary-headline">{{ profile.headline }}</p>
        </div>
        <div class="summary-contact">
          <a :href="`mailto:${profile.email}`" class="contact-link">{{ profile.email }}</a>
          <span>{{ profile.location }}</span>
          <a
            v-if="profile.orcid"
            :href="profile.orcid"
            target="_blank"
            rel="noopener noreferrer"
            class="contact-link"
          >
            ORCID: {{ profile.orcid.split("/").pop() }}
          </a>
          <a
            :href="EXTERNAL_PROFILES.github"
            target="_blank"
            rel="noopener noreferrer"
            class="contact-link"
          >
            GitHub: benatouba
          </a>
        </div>
      </div>

      <div class="highlights-strip">
        <article
          v-for="item in props.highlights"
          :key="`${item.value}-${item.label}`"
          class="highlight-pill"
        >
          <p class="pill-value">{{ item.value }}</p>
          <p class="pill-label">{{ item.label }}</p>
        </article>
      </div>

      <div class="cv-grid">
        <div class="cv-main">
          <div class="cv-card" data-cv-section="appointments">
            <h2 class="card-title">{{ t("cv.professionalAppointments") }}</h2>
            <div class="appointments-stack">
              <article
                v-for="item in props.appointments"
                :key="`${item.period}-${item.title}`"
                class="appointment-item"
              >
                <div class="appointment-top">
                  <div>
                    <p class="appointment-period">{{ item.period }}</p>
                    <h3 class="appointment-role">{{ item.title }}</h3>
                    <p class="appointment-info">
                      <a
                        v-if="item.institutionUrl"
                        :href="item.institutionUrl"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="institution-link"
                      >
                        {{ item.institution }}
                      </a>
                      <template v-else>{{ item.institution }}</template
                      ><template v-if="item.location"> · {{ item.location }}</template>
                    </p>
                  </div>
                </div>
                <p class="appointment-summary">{{ item.description }}</p>
                <ul class="appointment-highlights">
                  <li v-for="highlight in item.focusAreas" :key="highlight">
                    {{ highlight }}
                  </li>
                </ul>
              </article>
            </div>
          </div>
        </div>

        <div class="cv-side">
          <div class="cv-card" data-cv-section="honors">
            <h2 class="card-title">{{ t("cv.awardsAndHonors") }}</h2>
            <div class="list-stack compact">
              <article
                v-for="honor in props.honors"
                :key="`${honor.year}-${honor.title}`"
                class="list-item"
              >
                <h3 class="list-title">{{ honor.title }}</h3>
                <p class="list-subtitle">{{ honor.issuer }} · {{ honor.year }}</p>
                <p class="list-detail">{{ honor.description }}</p>
              </article>
            </div>
          </div>

          <div class="cv-card" data-cv-section="education">
            <h2 class="card-title">{{ t("cv.education") }}</h2>
            <div class="list-stack">
              <article
                v-for="entry in props.education"
                :key="`${entry.period}-${entry.degree}`"
                class="list-item"
              >
                <h3 class="list-title">{{ entry.degree }}</h3>
                <p class="list-subtitle">{{ entry.institution }} · {{ entry.period }}</p>
                <p class="list-detail">{{ entry.details }}</p>
              </article>
            </div>
          </div>

          <div class="cv-card" data-cv-section="certifications">
            <h2 class="card-title">{{ t("cv.certifications") }}</h2>
            <div class="list-stack compact">
              <article
                v-for="certification in props.certifications"
                :key="`${certification.year}-${certification.title}`"
                class="list-item"
              >
                <h3 class="list-title">{{ certification.title }}</h3>
                <p class="list-subtitle">
                  {{ certification.issuer
                  }}<template v-if="certification.year"> · {{ certification.year }}</template>
                </p>
                <p class="list-detail">{{ certification.description }}</p>
              </article>
            </div>
          </div>

          <div v-if="props.skillGroups.length" class="cv-card" data-cv-section="skills">
            <h2 class="card-title">{{ t("cv.technicalSkills") }}</h2>
            <div class="skill-groups-stack">
              <div v-for="group in props.skillGroups" :key="group.category" class="skill-group">
                <h3 class="skill-group-title">{{ group.category }}</h3>
                <div class="skill-group-chips">
                  <span v-for="item in group.items" :key="item" class="skill-chip">
                    {{ item }}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div
            id="cv-research-collaborations"
            class="cv-card"
            data-cv-section="research-collaborations"
          >
            <h2 class="card-title">{{ t("cv.researchCollaborations") }}</h2>
            <div class="collaboration-list">
              <article
                v-for="collaboration in props.collaborations"
                :key="collaboration.name"
                class="collaboration-item"
              >
                <h3 class="list-title">
                  <a
                    v-if="collaboration.url"
                    :href="collaboration.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="institution-link"
                  >
                    {{ collaboration.name }}
                  </a>
                  <template v-else>{{ collaboration.name }}</template>
                </h3>
                <p class="list-detail">{{ collaboration.note }}</p>
              </article>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.kicker,
.summary-kicker {
  margin: 0;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--primary);
}

.cv-page-title {
  margin: 0.3rem 0 0;
  font-family: var(--font-display);
  font-size: clamp(1.8rem, 3.4vw, 2.45rem);
  font-weight: 700;
  letter-spacing: -0.015em;
  line-height: 1.2;
  color: var(--page-text);
}

.section-copy {
  margin: 0.55rem 0 0;
  max-width: 72ch;
  font-size: 0.96rem;
  line-height: 1.7;
  color: var(--page-text-muted);
}

.cv-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 0.9rem;
}

.cv-heading-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
}

.cv-heading-copy {
  max-width: 68ch;
}

.cv-print-btn {
  flex-shrink: 0;
  font-weight: 600;
  box-shadow: 0 10px 22px color-mix(in srgb, var(--primary) 25%, transparent);
}

.cv-summary-card,
.cv-card,
.highlight-pill {
  border: 1px solid var(--border-color);
  border-radius: 14px;
  background: var(--surface);
}

.cv-summary-card {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.2rem;
}

.summary-name {
  margin: 0.45rem 0 0;
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--page-text);
}

.summary-headline {
  margin: 0.25rem 0 0;
  font-size: 0.95rem;
  color: var(--page-text-muted);
}

.summary-contact {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.3rem;
  font-size: 0.82rem;
  color: var(--page-text-muted);
}

.contact-link,
.institution-link {
  color: var(--primary);
  text-decoration: none;
}

.institution-link:hover {
  text-decoration: underline;
}

.highlights-strip {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(180px, 100%), 1fr));
  gap: 0.75rem;
  margin-top: 1rem;
}

.highlight-pill {
  padding: 0.85rem 0.95rem;
}

.pill-value {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--page-text);
}

.pill-label {
  margin: 0.2rem 0 0;
  font-size: 0.8rem;
  color: var(--page-text-muted);
}

.cv-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(280px, 1fr);
  gap: 1rem;
  margin-top: 1rem;
}

.cv-main,
.cv-side {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.cv-card {
  padding: 1.2rem;
}

.card-title {
  margin: 0 0 0.95rem;
  font-size: 1rem;
  font-weight: 700;
  color: var(--page-text);
}

.appointments-stack,
.list-stack {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.appointment-item,
.list-item {
  padding: 0.95rem 1rem;
  border: 1px solid var(--border-color);
  border-radius: 12px;
  background: var(--surface-muted);
}

.appointment-period {
  margin: 0;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--primary);
}

.appointment-role,
.list-title {
  margin: 0.35rem 0 0;
  font-size: 0.98rem;
  font-weight: 600;
  color: var(--page-text);
}

.appointment-info,
.list-subtitle {
  margin: 0.2rem 0 0;
  font-size: 0.82rem;
  color: var(--page-text-muted);
}

.appointment-summary,
.list-detail {
  margin: 0.55rem 0 0;
  font-size: 0.86rem;
  line-height: 1.65;
  color: var(--page-text-muted);
}

.appointment-highlights {
  margin: 0.7rem 0 0;
  padding: 0 0 0 1rem;
  font-size: 0.84rem;
  line-height: 1.7;
  color: var(--page-text-muted);
}

.compact .list-item {
  padding: 0.85rem 0.95rem;
}

.skill-groups-stack {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.skill-group {
  padding-bottom: 0.85rem;
  border-bottom: 1px solid var(--border-color);
}

.skill-group:last-child {
  padding-bottom: 0;
  border-bottom: none;
}

.skill-group-title {
  margin: 0;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--primary);
}

.skill-group-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-top: 0.55rem;
}

.skill-chip {
  display: inline-flex;
  align-items: center;
  padding: 0.2rem 0.55rem;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--page-text-muted);
  background: var(--chip-bg);
  border: 1px solid var(--border-color);
  border-radius: 999px;
}

.collaboration-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.collaboration-item {
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--border-color);
}

.collaboration-item:last-child {
  padding-bottom: 0;
  border-bottom: none;
}

@media (width <= 920px) {
  .cv-grid {
    grid-template-columns: 1fr;
  }

  .cv-summary-card {
    flex-direction: column;
  }

  .summary-contact {
    align-items: flex-start;
  }
}

@media print {
  .cv-print-btn {
    display: none !important;
  }

  .section-block {
    padding-block: 0;
  }

  .section-heading {
    margin-bottom: 0.85rem;
  }

  .cv-page-title {
    font-size: 1.5rem;
    color: #111111;
  }

  .kicker,
  .summary-kicker,
  .appointment-period,
  .contact-link,
  .institution-link {
    color: #0d5c7f;
  }

  .cv-grid {
    grid-template-columns: 1fr;
    gap: 0.75rem;
    margin-top: 0.75rem;
  }

  .cv-main,
  .cv-side {
    gap: 0.75rem;
  }

  .highlights-strip {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 0.5rem;
    margin-top: 0.75rem;
  }

  .cv-summary-card,
  .cv-card,
  .highlight-pill,
  .appointment-item,
  .list-item {
    background: #ffffff;
    border-color: #d0d7de;
    box-shadow: none;
    border-radius: 6px;
  }

  .cv-summary-card,
  .cv-card {
    padding: 0.75rem 0.85rem;
  }

  .highlight-pill,
  .appointment-item,
  .list-item {
    padding: 0.6rem 0.75rem;
    break-inside: avoid;
    page-break-inside: avoid;
  }

  .cv-summary-card,
  .skill-group,
  .collaboration-item {
    break-inside: avoid;
    page-break-inside: avoid;
  }

  .skill-group-title {
    color: #0d5c7f;
  }

  .skill-chip {
    background: #ffffff;
    border-color: #d0d7de;
    color: #333333;
  }

  .card-title {
    margin-bottom: 0.6rem;
    border-bottom: 1px solid #d0d7de;
    padding-bottom: 0.3rem;
    break-after: avoid;
    page-break-after: avoid;
  }

  .summary-name,
  .card-title,
  .pill-value,
  .appointment-role,
  .list-title {
    color: #111111;
  }

  .section-copy,
  .summary-headline,
  .summary-contact,
  .appointment-info,
  .appointment-summary,
  .appointment-highlights,
  .list-subtitle,
  .list-detail,
  .pill-label {
    color: #333333;
  }

  .appointment-summary,
  .appointment-highlights,
  .list-detail {
    font-size: 0.82rem;
    line-height: 1.45;
  }
}
</style>
