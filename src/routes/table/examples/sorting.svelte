<script lang="ts">
  import { Table } from "#lib/index.js";
  import { ArrowDown, ArrowUp } from "@lucide/svelte";

  type Column = "name" | "population";

  const CITIES = [
    { name: "Lagos", population: 15_388_000 },
    { name: "Osaka", population: 19_013_000 },
    { name: "Lima", population: 11_204_000 },
    { name: "Cairo", population: 22_183_000 },
  ];
  const COLUMNS: { key: Column; label: string; numeric?: boolean }[] = [
    { key: "name", label: "City" },
    { key: "population", label: "Population", numeric: true },
  ];

  let sort = $state({ by: "name" as Column, ascending: true });

  const sorted = $derived(
    CITIES.toSorted((a, b) => {
      const order =
        sort.by === "name"
          ? a.name.localeCompare(b.name)
          : a.population - b.population;
      return sort.ascending ? order : -order;
    }),
  );

  function sortBy(by: Column) {
    sort = { by, ascending: sort.by === by ? !sort.ascending : true };
  }
</script>

<Table>
  <caption>Largest cities</caption>
  <thead>
    <tr>
      {#each COLUMNS as column (column.key)}
        {const Arrow = $derived(sort.ascending ? ArrowUp : ArrowDown)}
        <th
          scope="col"
          aria-sort={sort.by === column.key
            ? sort.ascending
              ? "ascending"
              : "descending"
            : undefined}
          class={column.numeric ? "text-end" : undefined}
        >
          <button
            type="button"
            class="inline-flex items-center gap-1 rounded-sm focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-m3-secondary"
            onclick={() => sortBy(column.key)}
          >
            {column.label}
            <Arrow
              size={16}
              class={sort.by === column.key ? undefined : "invisible"}
            />
          </button>
        </th>
      {/each}
    </tr>
  </thead>
  <tbody>
    {#each sorted as city (city.name)}
      <tr>
        <td>{city.name}</td>
        <td class="text-end tabular-nums">
          {city.population.toLocaleString("en-US")}
        </td>
      </tr>
    {/each}
  </tbody>
</Table>
