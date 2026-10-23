import { useEffect } from "react";

// Fades in every [data-reveal] element once it scrolls into view. Children of a
// [data-reveal-group] get a small stagger via the --d custom property.
export default function useReveal() {
  useEffect(() => {
    document.querySelectorAll("[data-reveal-group]").forEach((group) => {
      Array.from(group.children).forEach((child, i) => {
        child.setAttribute("data-reveal", "");
        child.style.setProperty("--d", `${Math.min(i * 0.07, 0.49)}s`);
      });
    });

    const targets = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -5% 0px" }
    );
    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}
