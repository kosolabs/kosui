<script lang="ts">
  import {
    NavBar,
    NavBarItem,
    ORIENTATIONS,
    type Orientation,
  } from "#lib/index.js";
  import {
    Code,
    DocPage,
    Playground,
    SwitchSetting,
    ToggleButtonSetting,
  } from "#ui";
  import { Calendar, House, Inbox, Settings } from "@lucide/svelte";
  import { docs } from "./docs.js";

  const DESTINATIONS = [
    { name: "Home", icon: House, iconName: "House" },
    { name: "Inbox", icon: Inbox, iconName: "Inbox", badge: "3" },
    { name: "Calendar", icon: Calendar, iconName: "Calendar" },
    { name: "Settings", icon: Settings, iconName: "Settings" },
  ];

  let orientation: Orientation = $state("horizontal");
  let badges = $state(true);
  let current = $state("Home");

  const children = $derived(
    DESTINATIONS.map(
      ({ name, iconName, badge }) =>
        `<NavBarItem href="/${name.toLowerCase()}" icon={${iconName}}${
          name === "Home" ? " current" : ""
        }${badges && badge ? ` badge="${badge}"` : ""}>${name}</NavBarItem>`,
    ).join("\n"),
  );
</script>

<DocPage {docs}>
  {#snippet playground()}
    <Playground>
      {#snippet component()}
        <div
          class={[
            "flex h-80 w-full max-w-sm overflow-hidden rounded-md border",
            orientation === "horizontal" ? "flex-col" : "flex-row",
          ]}
        >
          <p
            class={[
              "flex grow items-center justify-center p-4 text-sm",
              orientation === "vertical" && "order-last",
            ]}
            aria-live="polite"
          >
            {current}
          </p>
          <NavBar {orientation} aria-label="Main">
            {#each DESTINATIONS as destination (destination.name)}
              <NavBarItem
                href="#{destination.name.toLowerCase()}"
                icon={destination.icon}
                badge={badges ? destination.badge : undefined}
                current={current === destination.name}
                onclick={(event) => {
                  event.preventDefault();
                  current = destination.name;
                }}
              >
                {destination.name}
              </NavBarItem>
            {/each}
          </NavBar>
        </div>
      {/snippet}
      {#snippet controls()}
        <ToggleButtonSetting
          bind:value={orientation}
          options={[...ORIENTATIONS]}
          label="Orientation"
        />
        <SwitchSetting bind:value={badges} label="Badges" />
      {/snippet}
      {#snippet code()}
        <Code
          component="NavBar"
          components={["NavBarItem"]}
          defaults={{ orientation: "horizontal" }}
          values={{ orientation, "aria-label": "Main" }}
          imports={[
            `import { Calendar, House, Inbox, Settings } from "@lucide/svelte";`,
          ]}
          {children}
        />
      {/snippet}
    </Playground>
  {/snippet}
</DocPage>
