/**
 * Motion utilities for the personal-brand site.
 *  initMotion(root) — scans for:
 *    [data-split]    word mask reveal
 *    [data-reveal]   fade-up (+ "stagger")
 *    [data-speed]    parallax collage (themarcus pattern: images fly at different speeds over giant type)
 *    [data-count]    count-up
 *  Returns a cleanup function. Everything is skipped for reduced motion.
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let lenis = null;
export async function initSmooth() {
  if (typeof window === "undefined" || matchMedia("(prefers-reduced-motion: reduce)").matches || lenis) return;
  const { default: Lenis } = await import("lenis");
  gsap.registerPlugin(ScrollTrigger);
  lenis = new Lenis({ duration: 1.2 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
}
export const toTop = () => { lenis?.scrollTo(0, { immediate: true }); window.scrollTo(0, 0); };

export function initMotion(root = document) {
  gsap.registerPlugin(ScrollTrigger);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  const ctx = gsap.context(() => {
    root.querySelectorAll("[data-split]").forEach((el) => {
      if (!el.dataset.done) { el.setAttribute("aria-label", el.textContent.trim()); el.innerHTML = el.textContent.trim().split(/\s+/).map((w) => `<span class="wm" aria-hidden="true"><span>${w}</span></span>`).join(" "); el.dataset.done = "1"; }
      gsap.fromTo(el.querySelectorAll(".wm>span"), { yPercent: 115 }, { yPercent: 0, duration: 1.1, ease: "expo.out", stagger: 0.05, scrollTrigger: { trigger: el, start: "top 90%", once: true } });
    });
    root.querySelectorAll("[data-reveal]").forEach((el) => {
      const t = el.dataset.reveal === "stagger" ? Array.from(el.children) : el;
      gsap.fromTo(t, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "expo.out", stagger: 0.1, clearProps: "transform,opacity", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
    });
    root.querySelectorAll("[data-speed]").forEach((el) => {
      gsap.fromTo(el, { y: () => innerHeight * 0.4 * +el.dataset.speed }, { y: () => -innerHeight * 0.9 * +el.dataset.speed, ease: "none", scrollTrigger: { trigger: el.closest("[data-collage]") ?? el, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true } });
    });
    root.querySelectorAll("[data-fade-scroll]").forEach((el) => gsap.to(el, { opacity: 0.12, scale: 0.94, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true } }));
    root.querySelectorAll("[data-count]").forEach((el) => {
      const o = { v: 0 }, end = +el.dataset.count;
      gsap.to(o, { v: end, duration: 2, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 90%", once: true }, onUpdate: () => (el.textContent = String(Math.round(o.v))) });
    });
  }, root);
  const t = setTimeout(() => ScrollTrigger.refresh(), 300);
  return () => { clearTimeout(t); ctx.revert(); };
}
