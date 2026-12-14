<script>
  import { page } from "$app/stores";
</script>
<svelte:head><title>{$page.status} — Nadia Karim</title></svelte:head>
<section class="sec page-top center"><p class="kicker">{$page.status}</p><h1 class="h1">{$page.status === 404 ? "This page took a brave detour." : "Something went wrong."}</h1><p class="muted">{$page.error?.message}</p><a href="/" class="pill big">Back home</a></section>
