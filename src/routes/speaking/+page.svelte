<script>
  import { talks } from "$lib/content.js";
  import { talkPhotos, photoUrl, srcset } from "$lib/images.js";
</script>
<svelte:head><title>Speaking — Nadia Karim</title><meta name="description" content="Keynotes by Nadia Karim on courageous leadership, decision-making and belonging." /></svelte:head>
<section class="sec page-top">
  <p class="kicker">Speaking</p>
  <h1 class="h1" data-split>Keynotes that change what people do on Monday.</h1>
  <div class="talks" data-reveal="stagger">
    {#each talks as t, i}<article class="talk"><div class="talk-img"><img src={photoUrl(talkPhotos[i], 600, 380)} srcset={srcset(talkPhotos[i], 600, 0.63)} sizes="(max-width: 900px) 100vw, 33vw" alt={talkPhotos[i].alt} loading="lazy" decoding="async" /></div><h2>{t.title}</h2><p>{t.desc}</p><dl><div><dt>Length</dt><dd>{t.length}</dd></div><div><dt>Best for</dt><dd>{t.audience}</dd></div></dl></article>{/each}
  </div>
  <div class="cta-row" data-reveal><a href="/contact?type=speaking" class="pill big">Check availability</a></div>
</section>
