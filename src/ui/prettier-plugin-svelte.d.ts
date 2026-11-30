declare module "prettier-plugin-svelte/browser" {
  import type { Plugin } from "prettier";

  export const languages: Plugin["languages"];
  export const options: Plugin["options"];
  export const parsers: Plugin["parsers"];
  export const printers: Plugin["printers"];
}
