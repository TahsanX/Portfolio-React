// Section links use real paths (/about, /work, …) instead of #hash anchors.
// A click updates the URL via pushState and scrolls — no navigation, no hash.
// Direct hits on /about (refresh, shared link) are handled by App on mount,
// and a server rewrite (vercel.json) serves index.html for any such path.
export function pathForId(id) {
  return id === "hero" ? "/" : `/${id}`;
}

export function idFromPath(pathname) {
  const clean = pathname.replace(/^\/+|\/+$/g, "");
  return clean || "hero";
}

export function scrollToId(id, { smooth = true } = {}) {
  const el = document.getElementById(id);
  el?.scrollIntoView({ behavior: smooth ? "smooth" : "auto" });
}

// Returns an onClick handler: updates the URL to a real path, then scrolls.
export function navigateToId(id) {
  return (e) => {
    e?.preventDefault?.();
    window.history.pushState(null, "", pathForId(id));
    scrollToId(id);
  };
}
