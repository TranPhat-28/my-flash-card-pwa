export const appThemes = ["light", "dark", "cupcake", "bumblebee"] as const;

export type AppTheme = (typeof appThemes)[number];

export const themeStorageKey = "my-flash-card-theme";

export const isAppTheme = (theme: string | null): theme is AppTheme =>
    appThemes.some((appTheme) => appTheme === theme);
