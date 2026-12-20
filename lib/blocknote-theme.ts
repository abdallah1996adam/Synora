import { darkDefaultTheme, type Theme } from "@blocknote/mantine";

// Match the app's grayscale dark palette using BlockNote's current theme shape.
export const outpostDarkTheme: Theme = {
  ...darkDefaultTheme,
  textColor: {
    ...darkDefaultTheme.textColor,
    placeholder: "oklch(0.72 0 0)",
    primary: "oklch(0.98 0 0)",
    menu: "oklch(0.98 0 0)",
    tooltip: "oklch(0.98 0 0)",
    hovered: "oklch(0.98 0 0)",
    selected: "oklch(0.98 0 0)",
    disabled: "oklch(0.72 0 0)",
    muted: "oklch(0.72 0 0)",
    secondary: "oklch(0.72 0 0)",
  },
  backgroundColor: {
    ...darkDefaultTheme.backgroundColor,
    muted: "oklch(0.24 0 0)",
    editor: "oklch(0.12 0 0)",
    menu: "oklch(0.17 0 0)",
    tooltip: "oklch(0.17 0 0)",
    hovered: "oklch(0.24 0 0)",
    selected: "oklch(0.32 0 0)",
    disabled: "oklch(0.24 0 0)",
  },
  border: {
    color: "oklch(1 0 0 / 10%)",
    colorStrong: "oklch(1 0 0 / 20%)",
  },
  fontFamily: { default: "var(--font-geist-sans)" },
  radius: { small: "4px", medium: "8px", large: "12px" },
  elements: {
    sideMenu: {
      iconColor: "oklch(0.72 0 0)",
      hoverBackground: "oklch(0.24 0 0)",
    },
  },
};
