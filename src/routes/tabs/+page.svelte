<script lang="ts">
  import {
    COLORS,
    SIZES,
    Tab,
    TabList,
    TabPanel,
    Tabs,
    type Color,
    type Size,
    type TabsLevel,
  } from "#lib/index.js";
  import { Code, DocPage, Playground, ToggleButtonSetting } from "#ui";
  import { docs } from "./docs.js";

  const TABS = [
    { value: "overview", label: "Overview", text: "What the project is for." },
    { value: "activity", label: "Activity", text: "What changed this week." },
    { value: "settings", label: "Settings", text: "Who can see the project." },
  ];

  let color: Color = $state("primary");
  let size: Size = $state("md");
  let level: TabsLevel = $state("primary");
  let value = $state("overview");
</script>

<DocPage {docs}>
  {#snippet playground()}
    <Playground>
      {#snippet component()}
        <Tabs bind:value {color} {size} {level} class="w-full max-w-md">
          <TabList aria-label="Project">
            {#each TABS as tab (tab.value)}
              <Tab value={tab.value}>{tab.label}</Tab>
            {/each}
          </TabList>
          {#each TABS as tab (tab.value)}
            <TabPanel value={tab.value} class="py-4 text-sm">
              {tab.text}
            </TabPanel>
          {/each}
        </Tabs>
      {/snippet}
      {#snippet controls()}
        <ToggleButtonSetting
          bind:value={color}
          options={[...COLORS]}
          label="Color"
        />
        <ToggleButtonSetting
          bind:value={size}
          options={[...SIZES]}
          label="Size"
        />
        <ToggleButtonSetting
          bind:value={level}
          options={["primary", "secondary"]}
          label="Level"
        />
      {/snippet}
      {#snippet code()}
        <Code
          component="Tabs"
          components={["Tab", "TabList", "TabPanel"]}
          bindables={{ value: "overview" }}
          defaults={{ color: "primary", size: "md", level: "primary" }}
          values={{ color, size, level }}
          children={[
            '<TabList aria-label="Project">',
            ...TABS.map(
              (tab) => `<Tab value="${tab.value}">${tab.label}</Tab>`,
            ),
            "</TabList>",
            ...TABS.map(
              (tab) =>
                `<TabPanel value="${tab.value}" class="py-4 text-sm">${tab.text}</TabPanel>`,
            ),
          ].join("\n")}
        />
      {/snippet}
    </Playground>
  {/snippet}
</DocPage>
