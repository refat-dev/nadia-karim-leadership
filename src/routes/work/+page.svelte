<script>
  import { work } from "$lib/content.js";
</script>
<svelte:head><title>Work — Nadia Karim</title><meta name="description" content="Programmes, books, talks and culture work by Nadia Karim." /></svelte:head>
<section class="sec page-top">
  <p class="kicker">Work</p>
  <h1 class="h1" data-split>Programmes, books and talks.</h1>
  <div class="showcase">
    {#each work as w, i}
      <article id={w.title.toLowerCase().replace(/[^a-z]+/g, "-")} class="show" class:rev={i % 2} data-reveal>
        <div class="show-art" style="background:linear-gradient(140deg,{w.color},#E7DFD3)" aria-hidden="true"><span></span><span></span></div>
        <div><p class="muted">{w.kind} · {w.year}</p><h2>{w.title}</h2><p class="lead">{w.text}</p><a href="/contact" class="link-arrow">Enquire →</a></div>
      </article>
    {/each}
  </div>
</section>
