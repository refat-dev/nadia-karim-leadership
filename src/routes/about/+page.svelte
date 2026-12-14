<script>
  import { timeline } from "$lib/content.js";
  import { portrait, photoUrl, srcset } from "$lib/images.js";
</script>
<svelte:head><title>About — Nadia Karim</title><meta name="description" content="Nadia Karim's background: organisational psychologist, people leader and founder of The Courage Lab." /></svelte:head>
<section class="sec page-top">
  <p class="kicker">About</p>
  <h1 class="h1" data-split>From psychology lab to the boardroom.</h1>
  <div class="about-grid">
    <div class="portrait" data-reveal><img src={photoUrl(portrait, 800, 1000)} srcset={srcset(portrait, 800, 1.25)} sizes="(max-width: 800px) 100vw, 45vw" alt={portrait.alt} decoding="async" /></div>
    <div data-reveal="stagger">
      <p class="lead">I grew up in Chattogram, studied organisational psychology in London, and spent a decade helping fast-growing companies stay human as they scaled.</p>
      <p class="muted">Today I coach founders and executives, run The Courage Lab, and speak to audiences around the world about decision-making, inclusion and leadership under pressure. My approach blends research with real-world practice — and a lot of honest conversation.</p>
      <p class="muted">Credentials: MSc Organisational Psychology (LSE), ICF Master Certified Coach, Fellow of the CIPD.</p>
    </div>
  </div>
</section>
<section class="sec">
  <p class="kicker">Professional background</p>
  <ol class="timeline" data-reveal="stagger">{#each timeline as [y, t, d]}<li><span class="muted">{y}</span><h2>{t}</h2><p>{d}</p></li>{/each}</ol>
</section>
<section class="sec">
  <p class="kicker">Recognition</p>
  <ul class="awards" data-reveal="stagger"><li>Thinkers50 Radar, 2025</li><li>Forbes 50 Over 50 Asia, 2024</li><li>CIPD Coach of the Year, 2023</li><li>Speaker at Web Summit, SXSW, TEDx</li></ul>
</section>
