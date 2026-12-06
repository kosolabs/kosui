<script lang="ts">
  import { ToastProvider } from "#lib/index.js";

  let { children } = $props();
</script>

<ToastProvider>
  {@render children()}
</ToastProvider>
