<script lang="ts">
  import "../app.css";
  import { onMount } from "svelte";
  import Lenis from "lenis";
  import Toast from "$lib/components/Toast.svelte";

  const pageLinks = [
    { name: "about", tag: "#about" },
    { name: "work", tag: "#experience" },
    { name: "projects", tag: "#projects" },
    { name: "contact", tag: "#contact" },
  ];

  let lenis: Lenis | undefined;

  const goTo = (e: MouseEvent, tag: string) => {
    if (!lenis) return;
    e.preventDefault();
    lenis.scrollTo(tag, { offset: -24, duration: 1.4 });
    history.replaceState(null, "", tag);
  };

  onMount(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 });
    let frame = 0;
    const raf = (time: number) => {
      lenis?.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis?.destroy();
      lenis = undefined;
    };
  });
</script>

<Toast />

<header
  class="fixed top-0 inset-x-0 z-50 bg-black/80 backdrop-blur-md"
>
  <div class="max-w-[1400px] mx-auto px-5 md:px-10 xl:px-16 h-16 flex items-center justify-between">
    <a href="#top" on:click={(e) => goTo(e, "#top")} class="label"><span class="hidden sm:inline">aderibigbe michael</span><span class="sm:hidden">am.</span></a>
    <nav class="flex items-center gap-4 md:gap-7">
      {#each pageLinks as link}
        <a href={link.tag} on:click={(e) => goTo(e, link.tag)} class="label u-link">{link.name}</a>
      {/each}
    </nav>
  </div>
</header>

<main id="top" class="max-w-[1400px] mx-auto px-5 md:px-10 xl:px-16">
  <slot />
</main>
