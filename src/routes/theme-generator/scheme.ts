import {
  argbFromHex,
  DynamicScheme,
  Hct,
  MaterialDynamicColors,
  Variant,
  type DynamicColor,
} from "@material/material-color-utilities";

export type Scheme = Record<string, string>;

/** The source color of the palette in Kosui's theme.css. */
export const KOSUI_SOURCE = "#116682";

/** The color roles a stylesheet sets on `:root`, like `on-primary`. */
export function rolesIn(css: string): string[] {
  const root = css.split(":root {")[1].split("}")[0];
  return [...root.matchAll(/--md-sys-color-([a-z-]+):/g)].map(
    ([, role]) => role,
  );
}

export function dynamicColor(role: string): DynamicColor | undefined {
  const key = role.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
  return (MaterialDynamicColors as unknown as Record<string, DynamicColor>)[
    key
  ];
}

function rgb(argb: number): string {
  return `rgb(${(argb >> 16) & 255} ${(argb >> 8) & 255} ${argb & 255})`;
}

export function scheme(source: string, dark: boolean, roles: string[]): Scheme {
  const tonalSpot = new DynamicScheme({
    sourceColorHct: Hct.fromInt(argbFromHex(source)),
    variant: Variant.TONAL_SPOT,
    isDark: dark,
    contrastLevel: 0,
  });
  return Object.fromEntries(
    roles.map((role) => [
      `--md-sys-color-${role}`,
      rgb(dynamicColor(role)!.getArgb(tonalSpot)),
    ]),
  );
}

export function inlineStyle(colors: Scheme): string {
  return Object.entries(colors)
    .map(([name, value]) => `${name}: ${value};`)
    .join(" ");
}

export function themeCssFor(source: string, roles: string[]): string {
  const block = (selector: string, colors: Scheme) =>
    [
      `${selector} {`,
      ...Object.entries(colors).map(([name, value]) => `  ${name}: ${value};`),
      "}",
    ].join("\n");
  return [
    block(":root", scheme(source, false, roles)),
    block(".dark", scheme(source, true, roles)),
  ].join("\n\n");
}
