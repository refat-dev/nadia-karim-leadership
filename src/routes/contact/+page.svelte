<script>
  /**
   * Contact page: SvelteKit form action with use:enhance (no page reload when JS is on).
   * Static build (VITE_PAGES, GitHub Pages): there is no server, so the same rules
   * run in the browser and the enquiry is stored by the demo shim (/api/contact).
   */
  import { enhance } from "$app/forms";
  import { browser } from "$app/environment";
  import { TYPES as types, validateContact, thanks } from "$lib/contact.js";
  const STATIC = !!import.meta.env.VITE_PAGES;
  let { form: serverForm } = $props();
  let local = $state(null);
  const form = $derived(local ?? serverForm);
  let sending = $state(false);
  // read ?type= only in the browser (query strings are not available while prerendering)
  const pre = $derived(browser && new URLSearchParams(location.search).get("type") === "speaking" ? "Speaking" : "Coaching");

  function submit({ formData, cancel }) {
    sending = true;
    if (STATIC) {
      cancel();
      const f = Object.fromEntries(formData);
      const { values, errors } = validateContact(f);
      if (Object.keys(errors).length) { local = { errors, values }; sending = false; return; }
      fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...values, website: f.website }) })
        .then((r) => r.json())
        .then((j) => { local = { success: true, message: f.website ? "Thanks!" : thanks(values.name) + (j.message?.includes("Demo") ? " (Demo mode: saved in your browser.)" : "") }; })
        .catch(() => { local = { errors: { message: "Something went wrong — please email me instead." }, values }; })
        .finally(() => (sending = false));
      return;
    }
    return async ({ update }) => { await update({ reset: false }); sending = false; };
  }
</script>
<svelte:head><title>Contact — Nadia Karim</title><meta name="description" content="Book a discovery call or invite Nadia Karim to speak." /></svelte:head>
<section class="sec page-top contact">
  <div>
    <p class="kicker">Contact</p>
    <h1 class="h1" data-split>Let's talk about what's next.</h1>
    <p class="muted" data-reveal>Coaching, keynotes, workshops or press — tell me a little about you. Or email <a href="mailto:hello@nadiakarim.com">hello@nadiakarim.com</a>.</p>
  </div>
  {#if form?.success}
    <div class="sent" role="status"><h2>Message received ✦</h2><p class="lead">{form.message}</p></div>
  {:else}
    <form method="POST" class="form" novalidate use:enhance={submit}>
      <label class:bad={form?.errors?.name}>Name<input name="name" autocomplete="name" value={form?.values?.name ?? ""} aria-invalid={!!form?.errors?.name} />{#if form?.errors?.name}<small>{form.errors.name}</small>{/if}</label>
      <label class:bad={form?.errors?.email}>Email<input name="email" type="email" autocomplete="email" value={form?.values?.email ?? ""} aria-invalid={!!form?.errors?.email} />{#if form?.errors?.email}<small>{form.errors.email}</small>{/if}</label>
      <fieldset class:bad={form?.errors?.type}><legend>I'm interested in</legend><div class="chips">
        {#each types as t}<label><input type="radio" name="type" value={t} checked={(form?.values?.type ?? pre) === t} /><span>{t}</span></label>{/each}
      </div>{#if form?.errors?.type}<small>{form.errors.type}</small>{/if}</fieldset>
      <label>Organisation<input name="org" autocomplete="organization" value={form?.values?.org ?? ""} /></label>
      <label class:bad={form?.errors?.message}>Message<textarea name="message" rows="5" aria-invalid={!!form?.errors?.message}>{form?.values?.message ?? ""}</textarea>{#if form?.errors?.message}<small>{form.errors.message}</small>{/if}</label>
      <input name="website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true" />
      <button class="pill big" disabled={sending}>{sending ? "Sending…" : "Send message"}</button>
    </form>
  {/if}
</section>
