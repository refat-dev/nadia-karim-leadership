<script>
  /**
   * Layout: header (name, statement menu, theme toggle), page transition
   * (fly/fade keyed on route), footer. Re-runs scroll motion after navigation.
   */
  import "@fontsource/fraunces/400.css";
  import "@fontsource/fraunces/600.css";
  import "@fontsource/fraunces/400-italic.css";
  import "@fontsource/inter/400.css";
  import "@fontsource/inter/500.css";
  import "../app.css";
  import { fly, fade } from "svelte/transition";
  import { cubicOut } from "svelte/easing";
  import { afterNavigate } from "$app/navigation";
  import { onMount, tick } from "svelte";
  import { initMotion, initSmooth, toTop } from "$lib/motion.js";

  let { data, children } = $props();
  let menu = $state(false);
  let light = $state(false);
  let cleanup = () => {};
  const reduced = typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

  onMount(() => { light = document.documentElement.dataset.theme === "light"; initSmooth(); });
  afterNavigate(async () => { menu = false; toTop(); cleanup(); await tick(); setTimeout(() => (cleanup = initMotion()), 450); });

  function toggleTheme() {
    light = !light;
    document.documentElement.dataset.theme = light ? "light" : "";
    try { localStorage.setItem("nk-theme", light ? "light" : "dark"); } catch {}
  }
  const links = [["/", "Home"], ["/about", "About"], ["/work", "Work"], ["/speaking", "Speaking"], ["/contact", "Contact"]];
</script>

<svelte:window onkeydown={(e) => e.key === "Escape" && (menu = false)} />
<a class="skip" href="#main">Skip to content</a>

<header class="hdr">
  <a href="/" class="name" aria-label="Nadia Karim, home">Nadia Karim</a>
  <button class="menu-btn" onclick={() => (menu = !menu)} aria-expanded={menu} aria-controls="statement" aria-label={menu ? "Close menu" : "Open menu"}>
    <span class:x={menu}></span><span class:x={menu}></span>
  </button>
</header>

{#if menu}
  <!-- Full-screen statement menu (themarcus.com pattern) -->
  <div id="statement" class="statement" transition:fly={{ y: -40, duration: reduced ? 0 : 600, easing: cubicOut }} role="dialog" aria-modal="true" aria-label="Menu">
    <p class="st-line">Nadia Karim helps leaders make <em>brave decisions</em> — and build teams that make them too.</p>
    <nav aria-label="Main">
      {#each links as [href, label], i}
        <a {href} in:fly={{ y: 30, delay: reduced ? 0 : 150 + i * 60, duration: 500 }} aria-current={data.path === href ? "page" : undefined}>{label}</a>
      {/each}
    </nav>
    <a href="/contact" class="pill">Work with Nadia</a>
  </div>
{/if}

<button class="theme" onclick={toggleTheme} aria-label={light ? "Switch to dark theme" : "Switch to light theme"} title="Toggle theme">◐</button>

{#key data.path}
  <main id="main" in:fly={{ y: 40, duration: reduced ? 0 : 700, delay: reduced ? 0 : 250, easing: cubicOut }} out:fade={{ duration: reduced ? 0 : 200 }}>
    {@render children()}
  </main>
{/key}

<footer class="ftr">
  <p class="ftr-big">Let's make your next chapter <em>braver.</em></p>
  <div class="ftr-row">
    <a href="mailto:hello@nadiakarim.com">hello@nadiakarim.com</a>
    <nav aria-label="Footer">{#each links as [href, label]}<a {href}>{label}</a>{/each}</nav>
    <span>© {new Date().getFullYear()} Nadia Karim</span>
  </div>
</footer>
