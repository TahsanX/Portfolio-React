// Scrolls to a section without touching the URL hash (keeps links as plain /#id
// for right-click/open-in-new-tab, but a normal click never rewrites the address bar).
export function scrollToId(id) {
  return (e) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };
}
