<script lang="ts">
  import { page } from "$app/state";
  import { Pagination } from "#lib/index.js";

  const PER_PAGE = 4;
  const RESULTS = Array.from(
    { length: 30 },
    (_, index) => `Recipe ${index + 1}`,
  );
  const COUNT = Math.ceil(RESULTS.length / PER_PAGE);

  let current = $derived(Number(page.url.searchParams.get("recipes") ?? 1));
  let shown = $derived(
    RESULTS.slice((current - 1) * PER_PAGE, current * PER_PAGE),
  );
</script>

<div class="flex w-full max-w-sm flex-col gap-4">
  <ol class="flex h-32 flex-col gap-2">
    {#each shown as result (result)}
      <li class="text-sm">{result}</li>
    {/each}
  </ol>
  <Pagination
    page={current}
    count={COUNT}
    href={(to) => `?recipes=${to}`}
    aria-label="Recipe pages"
    data-sveltekit-noscroll
  />
</div>
