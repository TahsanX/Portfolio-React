import { useCallback, useEffect, useState } from "react";
import Loader from "./components/Loader";
import Header from "./components/Header";
import MobileMenu from "./components/MobileMenu";
import { Grain, ScrollProgress } from "./components/Overlays";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Experience from "./sections/Experience";
import Work from "./sections/Work";
import Upcoming from "./sections/Upcoming";
import Research from "./sections/Research";
import Skills from "./sections/Skills";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";
import useReveal from "./hooks/useReveal";
import useScrollSpy from "./hooks/useScrollSpy";
import { nav } from "./data/profile";
import { idFromPath, scrollToId } from "./lib/scroll";

const SECTION_IDS = nav.map((n) => n.id);

function App() {
  const [ready, setReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useScrollSpy(SECTION_IDS);
  useReveal();

  const onLoaded = useCallback(() => {
    document.documentElement.classList.add("ready");
    setReady(true);
  }, []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const toggleMenu = useCallback(() => setMenuOpen((o) => !o), []);

  // Direct hits on a path like /about (refresh, shared link) land on the right
  // section instantly; back/forward also re-syncs the scroll position.
  useEffect(() => {
    const id = idFromPath(window.location.pathname);
    if (id !== "hero") scrollToId(id, { smooth: false });

    const onPopState = () => scrollToId(idFromPath(window.location.pathname));
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  return (
    <>
      <a
        href="#main"
        className="mono fixed left-4 top-4 z-[2000] -translate-y-24 bg-ink px-4 py-3 text-paper focus:translate-y-0"
      >
        Skip to content
      </a>
      <Loader onDone={onLoaded} />
      <Grain />
      <ScrollProgress />
      <Header active={active} menuOpen={menuOpen} onToggleMenu={toggleMenu} />
      <MobileMenu open={menuOpen} onClose={closeMenu} />
      <main id="main">
        <Hero ready={ready} />
        <About />
        <Experience />
        <Work />
        <Upcoming />
        <Research />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
