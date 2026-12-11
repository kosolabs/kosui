<script lang="ts">
  import { afterNavigate, goto } from "$app/navigation";
  import { resolve } from "$app/paths";
  import { page } from "$app/state";
  import {
    Action,
    Button,
    CommandPalette,
    Drawer,
    NavGroup,
    NavItem,
    Registry,
    Shortcut,
    ShortcutHint,
    TopAppBar,
  } from "#lib/index.js";
  import { KosuiLogo } from "#ui";
  import {
    CodeXml,
    House,
    Menu,
    Monitor,
    Moon,
    Search,
    Sun,
    type LucideIcon,
  } from "@lucide/svelte";
  import type { Snippet } from "svelte";
  import { on } from "svelte/events";
  import themeCss from "#lib/theme.css?raw";
  import "../app.css";
  import GithubMark from "./github-mark.svelte";
  import { SUMMARY } from "./docs.js";
  import { CATEGORIES, findPage, GUIDES, type NavItem as Page } from "./nav.js";
  import {
    KOSUI_SOURCE,
    rolesIn,
    themeCssFor,
  } from "./theme-generator/scheme.js";
  import { setTheme, Theme, type ThemeName } from "./theme.svelte.js";

  const { children }: { children: Snippet } = $props();

  const THEMES: Record<ThemeName, { label: string; icon: LucideIcon }> = {
    light: { label: "Light", icon: Sun },
    dark: { label: "Dark", icon: Moon },
    system: { label: "System", icon: Monitor },
  };
  const GITHUB = "https://github.com/kosolabs/kosui";
  const home = resolve("/");
  const OVERVIEW: Page = {
    name: "Overview",
    href: home,
    description: SUMMARY,
    icon: House,
  };
  const GUIDE_PAGES = [OVERVIEW, ...GUIDES];
  const SECTIONS = [{ name: "Guides", items: GUIDE_PAGES }, ...CATEGORIES];
  const PALETTE_SHORTCUT = new Shortcut({ key: "k", mod: true });

  const theme = setTheme(new Theme());
  const registry = new Registry();
  let navOpen = $state(false);
  let paletteOpen = $state(false);

  const current = $derived(findPage(page.url.pathname));
  const currentTheme = $derived(THEMES[theme.name]);

  $effect(() =>
    registry.register(
      new Action({
        id: "palette",
        name: "Search docs",
        icon: Search,
        shortcut: PALETTE_SHORTCUT,
        enabled: () => !paletteOpen,
        callback: () => (paletteOpen = true),
      }),
      ...SECTIONS.flatMap((section) =>
        section.items.map(
          (item) =>
            new Action({
              id: item.href,
              category: section.name,
              name: item.name,
              description: item.description,
              icon: item.icon,
              // eslint-disable-next-line svelte/no-navigation-without-resolve -- nav.ts resolves every href
              callback: () => goto(item.href),
            }),
        ),
      ),
      ...(Object.keys(THEMES) as ThemeName[]).map(
        (name) =>
          new Action({
            id: `theme-${name}`,
            category: "Theme",
            name: THEMES[name].label,
            icon: THEMES[name].icon,
            selected: () => theme.name === name,
            callback: () => theme.set(name),
          }),
      ),
      new Action({
        id: "github",
        category: "Open",
        name: "GitHub",
        description: "The Kosui repository on GitHub",
        icon: CodeXml,
        callback: () => (location.href = GITHUB),
      }),
    ),
  );

  $effect(() => {
    document.documentElement.classList.toggle("dark", theme.dark);
  });

  $effect(() => {
    if (theme.source === KOSUI_SOURCE) return;
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(themeCssFor(theme.source, rolesIn(themeCss)));
    document.adoptedStyleSheets.push(sheet);
    return () => {
      document.adoptedStyleSheets = document.adoptedStyleSheets.filter(
        (adopted) => adopted !== sheet,
      );
    };
  });

  $effect(() =>
    on(matchMedia("(min-width: 48rem)"), "change", (event) => {
      if (event.matches) navOpen = false;
    }),
  );

  afterNavigate(() => (navOpen = false));
</script>

<svelte:head>
  <title>{current ? `${current.name} · Kosui` : "Kosui"}</title>
  <meta name="description" content={current?.description ?? SUMMARY} />
</svelte:head>

{#snippet navigation(inDrawer: boolean)}
  <nav aria-label="Docs" class="flex flex-col gap-0.5">
    {#each GUIDE_PAGES as item (item.href)}
      <NavItem
        href={item.href}
        current={item.href === page.url.pathname}
        autofocus={inDrawer && item.href === page.url.pathname}
        size="sm"
      >
        {item.name}
      </NavItem>
    {/each}
    {#each CATEGORIES as category (category.name)}
      <NavGroup label={category.name}>
        {#each category.items as item (item.href)}
          <NavItem
            href={item.href}
            current={item.href === page.url.pathname}
            autofocus={inDrawer && item.href === page.url.pathname}
            size="sm"
          >
            {item.name}
          </NavItem>
        {/each}
      </NavGroup>
    {/each}
  </nav>
{/snippet}

<!-- Before the page, so the page's own shortcuts take precedence -->
<CommandPalette
  bind:open={paletteOpen}
  {registry}
  label="Search docs"
  placeholder="Search pages and commands"
/>

<a
  href="#main"
  class="sr-only z-50 rounded-md bg-m3-primary px-4 py-2 text-m3-on-primary focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
>
  Skip to content
</a>

<div class="flex h-dvh flex-col [timeline-scope:--main]">
  <TopAppBar class="[animation-timeline:--main]">
    {#snippet leading()}
      <Button
        icon={Menu}
        variant="plain"
        color="plain"
        class="md:hidden"
        aria-label="Navigation"
        aria-haspopup="dialog"
        aria-expanded={navOpen}
        onclick={() => (navOpen = true)}
      />
    {/snippet}
    <a
      href={home}
      class="flex w-fit items-center gap-2 rounded-md text-2xl font-light focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-m3-secondary"
    >
      <KosuiLogo />
      Kosui
    </a>
    {#snippet trailing()}
      <Button
        icon={Search}
        variant="plain"
        color="plain"
        aria-label="Search docs"
        aria-keyshortcuts={PALETTE_SHORTCUT.toString()}
        aria-haspopup="dialog"
        onclick={() => (paletteOpen = true)}
      >
        {#snippet tooltip()}
          <span class="flex items-center gap-2">
            Search docs <ShortcutHint shortcut={PALETTE_SHORTCUT} />
          </span>
        {/snippet}
      </Button>
      <Button
        href={GITHUB}
        variant="plain"
        color="plain"
        aria-label="GitHub"
        class="size-10 px-0"
      >
        <GithubMark class="size-5" />
      </Button>
      <Button
        icon={currentTheme.icon}
        variant="plain"
        color="plain"
        tooltip="Theme: {currentTheme.label}"
        onclick={() => theme.cycle()}
      />
    {/snippet}
  </TopAppBar>

  <div class="flex min-h-0 flex-1">
    <aside class="hidden w-60 shrink-0 overflow-y-auto border-r p-3 md:block">
      {@render navigation(false)}
    </aside>

    <main
      id="main"
      class="flex flex-1 flex-col gap-4 overflow-y-auto p-6 [scroll-timeline:--main] md:p-8"
    >
      {#if current}
        <h1 class="text-4xl font-light">{current.name}</h1>
      {/if}
      {@render children()}
    </main>
  </div>
</div>

<Drawer bind:open={navOpen} aria-label="Navigation">
  {@render navigation(true)}
</Drawer>
