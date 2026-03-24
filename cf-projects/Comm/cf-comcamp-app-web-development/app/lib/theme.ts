import { useAuthStore } from "./stores/auth";

export type Theme = "light" | "dark";
export type ThemeColors = Record<string, string>;

export function applyTheme(theme: Theme) {
      const root = document.documentElement;

      if (theme === "dark") {
            root.classList.add("dark");
            // root.style.colorScheme = "dark";
      } else {
            root.classList.remove("dark");
            // root.style.colorScheme = "light";
      }

      // const colors = theme === "dark" ? useAuthStore.getState().settings?.color_dark : useAuthStore.getState().settings?.color_light;
      // if (!colors) return;
      //
      // Object.entries(colors).forEach(([key, value]) => {
      //       root.style.setProperty(key, value);
      // });

      localStorage.setItem("theme", theme);
}
