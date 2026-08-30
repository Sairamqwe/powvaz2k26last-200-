import { useEffect, useRef, useState } from "react";

export type Route = "home" | "login" | "admin";

/** Tiny hash router: #/login, #/admin, everything else is the landing page. */
function parse(): Route {
  const h = window.location.hash;
  if (h.startsWith("#/login")) return "login";
  if (h.startsWith("#/admin")) return "admin";
  return "home";
}

export function navigate(to: Route) {
  const target = to === "home" ? "#/" : `#/${to}`;
  if (window.location.hash === target) window.dispatchEvent(new HashChangeEvent("hashchange"));
  else window.location.hash = target;
}

export default function useHashRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parse());
  const last = useRef<Route>(route);

  useEffect(() => {
    const onChange = () => {
      const next = parse();
      if (next === last.current) return; // plain #about-style anchor: leave scroll alone
      last.current = next;
      setRoute(next);
      window.scrollTo({ top: 0, behavior: "auto" });
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  return route;
}

/** Smooth anchor scroll that keeps the hash router out of the way. */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 92;
  window.scrollTo({ top, behavior: "smooth" });
}
