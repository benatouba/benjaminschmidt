import type { Component } from "vue";
import type { RouteRecordRaw } from "vue-router";

import { SUPPORTED_LOCALES } from "@/i18n";
import { localizePath } from "@/router/localize";

import type { LegalPageKey } from "@/data/legal/types";
import type { AppLocale } from "@/i18n";

export type RouteKey =
  | "home"
  | "cv"
  | "publications"
  | "publication-detail"
  | "projects"
  | "contact"
  | "consulting"
  | "impressum"
  | "privacy"
  | "terms";

export interface SiteRouteMeta {
  locale: AppLocale;
  routeKey: RouteKey;
  basePath: string;
  legalPageKey?: LegalPageKey;
}

interface BaseRouteDefinition {
  routeKey: RouteKey;
  basePath: string;
  component: () => Promise<{ default: Component }>;
  legalPageKey?: LegalPageKey;
  changefreq: "weekly" | "monthly" | "yearly";
  priority: string;
  dynamic?: "publication";
}

export const BASE_ROUTES: readonly BaseRouteDefinition[] = [
  {
    routeKey: "home",
    basePath: "/",
    component: () => import("@/pages/index.vue"),
    changefreq: "weekly",
    priority: "1.0",
  },
  {
    routeKey: "cv",
    basePath: "/cv",
    component: () => import("@/pages/cv.vue"),
    changefreq: "monthly",
    priority: "0.9",
  },
  {
    routeKey: "publications",
    basePath: "/publications",
    component: () => import("@/pages/publications.vue"),
    changefreq: "monthly",
    priority: "0.9",
  },
  {
    routeKey: "publication-detail",
    basePath: "/publications/:slug",
    component: () => import("@/pages/publications/[slug].vue"),
    changefreq: "yearly",
    priority: "0.7",
    dynamic: "publication",
  },
  {
    routeKey: "projects",
    basePath: "/projects",
    component: () => import("@/pages/projects.vue"),
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    routeKey: "contact",
    basePath: "/contact",
    component: () => import("@/pages/contact.vue"),
    changefreq: "monthly",
    priority: "0.7",
  },
  {
    routeKey: "consulting",
    basePath: "/consulting",
    component: () => import("@/pages/consulting.vue"),
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    routeKey: "impressum",
    basePath: "/impressum",
    component: () => import("@/pages/impressum.vue"),
    legalPageKey: "impressum",
    changefreq: "yearly",
    priority: "0.3",
  },
  {
    routeKey: "privacy",
    basePath: "/privacy",
    component: () => import("@/pages/privacy.vue"),
    legalPageKey: "privacy",
    changefreq: "yearly",
    priority: "0.3",
  },
  {
    routeKey: "terms",
    basePath: "/terms",
    component: () => import("@/pages/terms.vue"),
    legalPageKey: "terms",
    changefreq: "yearly",
    priority: "0.3",
  },
];

const LEGAL_BASE_PATHS = new Set(
  BASE_ROUTES.filter((definition) => Boolean(definition.legalPageKey)).map(
    (definition) => definition.basePath,
  ),
);

export const isLegalBasePath = (basePath: string): boolean => {
  return LEGAL_BASE_PATHS.has(basePath);
};

const RETIRED_ROUTE_REDIRECTS: readonly { fromBasePath: string; toBasePath: string }[] = [
  { fromBasePath: "/career", toBasePath: "/cv" },
  { fromBasePath: "/profiles", toBasePath: "/contact" },
  { fromBasePath: "/services", toBasePath: "/consulting" },
];

export const createLocalizedRoutes = (): RouteRecordRaw[] => {
  const routes: RouteRecordRaw[] = [];

  for (const locale of SUPPORTED_LOCALES) {
    for (const definition of BASE_ROUTES) {
      const path = localizePath(definition.basePath, locale);
      const meta: SiteRouteMeta = {
        locale,
        routeKey: definition.routeKey,
        basePath: definition.basePath,
        ...(definition.legalPageKey ? { legalPageKey: definition.legalPageKey } : {}),
      };

      routes.push({
        path,
        name: `${locale}:${definition.routeKey}`,
        component: definition.component,
        meta: meta as unknown as Record<string, unknown>,
      });
    }

    for (const redirectRule of RETIRED_ROUTE_REDIRECTS) {
      routes.push({
        path: localizePath(redirectRule.fromBasePath, locale),
        redirect: localizePath(redirectRule.toBasePath, locale),
      });
    }
  }

  routes.push({
    path: "/:pathMatch(.*)*",
    name: "not-found",
    redirect: "/",
  });

  return routes;
};

export interface PrerenderRouteEntry {
  routeKey: RouteKey;
  locale: AppLocale;
  basePath: string;
  path: string;
  changefreq: "weekly" | "monthly" | "yearly";
  priority: string;
}

export const getPrerenderRouteManifest = (
  publicationSlugs: readonly string[],
): PrerenderRouteEntry[] => {
  const entries: PrerenderRouteEntry[] = [];

  for (const locale of SUPPORTED_LOCALES) {
    for (const definition of BASE_ROUTES) {
      if (definition.dynamic === "publication") {
        for (const slug of publicationSlugs) {
          const basePath = `/publications/${slug}`;
          entries.push({
            routeKey: definition.routeKey,
            locale,
            basePath,
            path: localizePath(basePath, locale),
            changefreq: definition.changefreq,
            priority: definition.priority,
          });
        }
      } else {
        entries.push({
          routeKey: definition.routeKey,
          locale,
          basePath: definition.basePath,
          path: localizePath(definition.basePath, locale),
          changefreq: definition.changefreq,
          priority: definition.priority,
        });
      }
    }
  }

  return entries;
};
