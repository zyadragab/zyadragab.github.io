import { useSyncExternalStore } from "react";

// True when there is room for two columns. The same 900 px as in the styles.
const query = window.matchMedia("(min-width: 900px)");
const subscribe = (f) => { query.addEventListener("change", f); return () => query.removeEventListener("change", f); };
export const useWide = () => useSyncExternalStore(subscribe, () => query.matches);
