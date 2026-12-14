<script>
  /** Home: giant name + parallax collage → intro → expertise → achievements → work → testimonials → CTA. */
  import { expertise, achievements, work, testimonials } from "$lib/content.js";
  import { collage, portrait, photoUrl, srcset } from "$lib/images.js";
  // Collage tiles: photos over a tinted ground (shown while loading), each with its own scroll speed.
  const tiles = [
    { x: "4%", w: "16vw", h: "21vw", speed: 0.6, bg: "linear-gradient(160deg,#C4553A,#E7B38F)", cap: "Keynote, Lisbon" },
    { x: "26%", w: "20vw", h: "26vw", speed: 1.1, bg: "linear-gradient(200deg,#3E5C76,#9DB4C0)", cap: "Workshop, Dhaka" },
    { x: "56%", w: "18vw", h: "24vw", speed: 0.75, bg: "linear-gradient(140deg,#6E7B4F,#D9D5A7)", cap: "The Courage Lab" },
    { x: "78%", w: "15vw", h: "19vw", speed: 1.35, bg: "linear-gradient(180deg,#8A5A83,#E2C6DA)", cap: "Book launch" },
    { x: "12%", w: "13vw", h: "16vw", speed: 1.6, bg: "linear-gradient(120deg,#E7DFD3,#C4553A)", cap: "1:1 coaching" },
    { x: "66%", w: "12vw", h: "15vw", speed: 1.9, bg: "linear-gradient(220deg,#141414,#C4553A)", cap: "Podcast" },
  ];
  let ti = $state(0);
</script>
<svelte:head><title>Nadia Karim — Leadership Coach & Keynote Speaker</title><meta name="description" content="Nadia Karim is an executive coach, keynote speaker and author helping leaders make brave decisions and build courageous teams." /></svelte:head>

<section class="hero" data-collage>
  <h1 class="giant" data-fade-scroll><span>Nadia</span><span>Karim</span></h1>
  <p class="hero-role">Leadership coach · Keynote speaker · Author</p>
  {#each tiles as t, i}
    <figure class="tile" data-speed={t.speed} style="left:{t.x};width:{t.w};height:{t.h};top:{55 + (i % 3) * 22}vh;background:{t.bg}">
      <img class="tile-img" src={photoUrl(collage[i], 500, 650)} srcset={srcset(collage[i], 500, 1.3)} sizes="20vw" alt={collage[i].alt} loading={i < 4 ? "eager" : "lazy"} decoding="async" /><figcaption>{t.cap}</figcaption>
    </figure>
  {/each}
</section>

<section class="sec intro">
  <img class="intro-portrait" src={photoUrl(portrait, 240, 240)} srcset="{photoUrl(portrait, 240, 240)} 1x, {photoUrl(portrait, 480, 480)} 2x" alt={portrait.alt} loading="lazy" decoding="async" data-reveal />
  <p class="kicker">Hello, I'm Nadia</p>
  <p class="intro-text" data-split>I help founders and executives lead with clarity and courage — so their teams can do the best work of their lives.</p>
  <a href="/about" class="link-arrow" data-reveal>My story →</a>
</section>

<section class="sec">
  <p class="kicker">Expertise</p>
  <div class="exp" data-reveal="stagger">
    {#each expertise as e, i}<article><span class="num">0{i + 1}</span><h2>{e.t}</h2><p>{e.d}</p></article>{/each}
  </div>
</section>

<section class="sec stats" aria-label="Achievements">
  {#each achievements as [v, l]}<div><b><span data-count={v.replace(/\D/g, "")}>{v}</span>{v.includes("+") ? "+" : ""}</b><span>{l.replace("+ ", "")}</span></div>{/each}
</section>

<section class="sec">
  <div class="sec-head"><p class="kicker">Selected work</p><a href="/work" class="link-arrow">All work →</a></div>
  <div class="work-list" data-reveal="stagger">
    {#each work as w}
      <a href="/work#{w.title.toLowerCase().replace(/[^a-z]+/g, '-')}" class="work-row" style="--c:{w.color}">
        <span class="sw" aria-hidden="true"></span><h3>{w.title}</h3><span class="muted">{w.kind}</span><span class="muted">{w.year}</span>
      </a>
    {/each}
  </div>
</section>

<section class="sec testi" aria-label="Testimonials">
  <p class="kicker">Kind words</p>
  {#key ti}<blockquote data-split>“{testimonials[ti].q}”</blockquote>{/key}
  <p class="who"><b>{testimonials[ti].n}</b> — {testimonials[ti].r}</p>
  <div class="tnav">
    {#each testimonials as _, i}<button class:on={i === ti} onclick={() => (ti = i)} aria-label="Testimonial {i + 1}" aria-pressed={i === ti}></button>{/each}
  </div>
</section>

<section class="sec cta">
  <h2 data-split>Ready to lead braver?</h2>
  <div class="cta-row" data-reveal><a href="/contact" class="pill big">Book a discovery call</a><a href="/speaking" class="pill ghost big">Invite Nadia to speak</a></div>
</section>
