// Everything is on one page, so everything has an address: #project-one, #certificate-first, #chapter-2.
// When the thing itself is gone, its section is the next best place.
const SECTION = { project: "projects", certificate: "certificates", event: "events", moment: "journey", chapter: "journey" };

export const idFromHash = (hash) => decodeURIComponent(hash.replace(/^#/, ""));

/*
  Goes to an element, and asks whatever hides it to show it first. If that opens a window over the page
  (a certificate), there is nothing to scroll to, except for somebody who has just arrived.
  Returns false when there is no such element, and "opened" when a window took over.
*/
export function reveal(id, { focus = true, arriving = false } = {}) {
  const to = document.getElementById(id) || document.getElementById(SECTION[id.split("-")[0]]);
  if (!to) return false;
  if (!to.dispatchEvent(new CustomEvent("unfold", { bubbles: true, cancelable: true }))) {
    if (arriving) to.scrollIntoView({ block: "center" });
    return "opened";
  }
  // On a wide screen the buttons and the content are one picture, so go to the top of it
  const all = to.closest(".switcher");
  (all && matchMedia("(min-width: 900px)").matches ? all : to).scrollIntoView();
  document.querySelector("[data-landed]")?.removeAttribute("data-landed");
  to.dataset.landed = "";
  if (focus) {
    if (!to.matches("a, button")) to.tabIndex = -1;
    to.focus({ preventScroll: true });
  }
  return true;
}
