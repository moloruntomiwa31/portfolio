// Svelte action: fades an element up the first time it scrolls into view.
export function reveal(node: HTMLElement, delay = 0) {
  node.classList.add("reveal");
  node.style.setProperty("--delay", `${delay}s`);

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          node.classList.add("in");
          observer.disconnect();
        }
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );
  observer.observe(node);

  return { destroy: () => observer.disconnect() };
}
