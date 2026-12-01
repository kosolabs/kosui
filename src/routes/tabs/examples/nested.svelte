<script lang="ts">
  import { Tab, TabList, TabPanel, Tabs } from "#lib/index.js";

  let section = $state("movies");
  let list = $state("popular");
</script>

<Tabs bind:value={section} class="w-full max-w-md">
  <TabList aria-label="Library">
    <Tab value="movies">Movies</Tab>
    <Tab value="shows">Shows</Tab>
  </TabList>
  <TabPanel value="movies">
    <Tabs bind:value={list} level="secondary">
      <TabList aria-label="Movies">
        <Tab value="popular">Popular</Tab>
        <Tab value="new">New</Tab>
        <Tab value="watchlist">Watchlist</Tab>
      </TabList>
      <TabPanel value="popular" class="py-4 text-sm">
        The most watched movies this month.
      </TabPanel>
      <TabPanel value="new" class="py-4 text-sm">
        Movies added this week.
      </TabPanel>
      <TabPanel value="watchlist" class="py-4 text-sm">
        Movies you saved for later.
      </TabPanel>
    </Tabs>
  </TabPanel>
  <TabPanel value="shows" class="py-4 text-sm">Shows you're watching.</TabPanel>
</Tabs>
