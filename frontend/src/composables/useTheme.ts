import { computed, onMounted, onUnmounted, readonly, ref } from "vue";

export type ThemeMode = "light" | "dark";

export const THEME_STORAGE_KEY = "theme";

const THEME_COLOR_BY_MODE: Record<ThemeMode, string> = {
  light: "#eae6de",
  dark: "#0d151e",
};

const activeTheme = ref<ThemeMode>("light");

const readStoredTheme = (): ThemeMode | null => {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return stored === "light" || stored === "dark" ? stored : null;
  } catch {
    return null;
  }
};

const persistTheme = (mode: ThemeMode) => {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, mode);
  } catch {
    // Ignore storage write failures (e.g. private browsing restrictions).
  }
};

const getSystemPreferredTheme = (): ThemeMode => {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return "light";
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

export const applyThemeToDocument = (mode: ThemeMode) => {
  if (typeof document === "undefined") {
    return;
  }

  document.documentElement.setAttribute("data-theme", mode);
  const metaThemeColor = document.querySelector('meta[name="theme-color"]');
  if (metaThemeColor) {
    metaThemeColor.setAttribute("content", THEME_COLOR_BY_MODE[mode]);
  }
};

export const resolveInitialTheme = (): ThemeMode => {
  return readStoredTheme() ?? getSystemPreferredTheme();
};

export const useTheme = () => {
  let mediaQuery: MediaQueryList | null = null;

  const handleSystemChange = (event: MediaQueryListEvent) => {
    if (readStoredTheme() !== null) {
      return;
    }

    const nextMode: ThemeMode = event.matches ? "dark" : "light";
    activeTheme.value = nextMode;
    applyThemeToDocument(nextMode);
  };

  onMounted(() => {
    const resolved = resolveInitialTheme();
    activeTheme.value = resolved;
    applyThemeToDocument(resolved);

    if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
      mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
      mediaQuery.addEventListener("change", handleSystemChange);
    }
  });

  onUnmounted(() => {
    mediaQuery?.removeEventListener("change", handleSystemChange);
    mediaQuery = null;
  });

  const setTheme = (mode: ThemeMode) => {
    activeTheme.value = mode;
    persistTheme(mode);
    applyThemeToDocument(mode);
  };

  const toggleTheme = () => {
    setTheme(activeTheme.value === "dark" ? "light" : "dark");
  };

  return {
    theme: readonly(activeTheme),
    isDark: computed(() => activeTheme.value === "dark"),
    setTheme,
    toggleTheme,
  };
};
