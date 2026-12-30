import { useEffect, useState } from "react";

// The id of the section that is under the upper part of the screen
export function useCurrentSection(ids) {
  const [current, setCurrent] = useState("");
  useEffect(() => {
    const seen = new IntersectionObserver((entries) => {
      const now = entries.find((e) => e.isIntersecting);
      if (now) setCurrent(now.target.id);
      else setCurrent((id) => (entries.some((e) => e.target.id === id) ? "" : id));
    }, { rootMargin: "-32% 0px -67% 0px" });
    ids.forEach((id) => { const el = document.getElementById(id); if (el) seen.observe(el); });
    return () => seen.disconnect();
  }, [ids]);
  return current;
}
