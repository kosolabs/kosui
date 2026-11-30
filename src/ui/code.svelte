<script lang="ts">
  import CodeBlock from "./code-block.svelte";
  import { formatSvelte } from "./format.js";

  export type CodeProps = {
    component: string;
    components?: string[];
    bindables?: Record<string, unknown>;
    defaults: Record<string, unknown>;
    values: Record<string, unknown>;
    expressions?: Record<string, string | undefined>;
    imports?: string[];
    children?: string;
  };
  let {
    component,
    components = [],
    bindables = {},
    defaults,
    values,
    expressions = {},
    imports = [],
    children,
  }: CodeProps = $props();

  function eq(objA: unknown, objB: unknown): boolean {
    return JSON.stringify(objA) === JSON.stringify(objB);
  }

  function attribute(key: string, value: unknown): string {
    if (value === true) {
      return key;
    }
    if (typeof value === "string") {
      return `${key}="${value}"`;
    }
    return `${key}={${JSON.stringify(value)}}`;
  }

  const code = $derived.by(() => {
    const props = Object.keys(bindables).map((name) => `bind:${name}`);
    for (const [key, value] of Object.entries(values)) {
      if (value !== undefined && !eq(value, defaults[key])) {
        props.push(attribute(key, value));
      }
    }
    for (const [key, expression] of Object.entries(expressions)) {
      if (expression !== undefined) {
        props.push(`${key}={${expression}}`);
      }
    }

    const state = Object.entries(bindables).map(
      ([name, initial]) => `let ${name} = $state(${JSON.stringify(initial)});`,
    );
    const tag = [component, ...props].join(" ");
    return [
      `<${"script"} lang="ts">`,
      `import { ${[component, ...components].join(", ")} } from "kosui";`,
      ...imports,
      ...(state.length > 0 ? ["", ...state] : []),
      `</${"script"}>`,
      "",
      children === undefined
        ? `<${tag} />`
        : `<${tag}>\n${children}\n</${component}>`,
    ].join("\n");
  });

  let formatted = $state<string>();
  $effect(() => {
    const unformatted = code;
    formatSvelte(unformatted).then((result) => {
      if (unformatted === code) formatted = result;
    });
  });
</script>

<CodeBlock code={formatted ?? code} />
