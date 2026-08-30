import { useEffect, useState } from "react";
import { Zap } from "lucide-react";
import { navigate, scrollToId } from "@/hooks/useHashRoute";
import { cn } from "@/utils/cn";

const LINKS = [
  { label: "About", id: "about" },
  { label: "Events", id: "events" },
  { label: "Register", id: "register" },
  { label: "Contact", id: "contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const max = document.body.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, y / max) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    scrollToId(id);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-500",
        scrolled
          ? "border-b border-volt/25 bg-[#050d1f]/72 backdrop-blur-xl shadow-[0_18px_60px_-32px_rgba(0,179,255,0.8)]"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-[1340px] items-center justify-between gap-4 px-4 sm:px-7">
        {/* brand */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            navigate("home");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="group flex items-center gap-3"
        >
          <span className="relative grid h-11 w-11 place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-[#7fe2ff] via-volt to-[#0066a8] shadow-[0_0_24px_rgba(0,179,255,0.7)] transition-transform duration-300 group-hover:scale-105">
            <Zap className="h-6 w-6 text-[#04101f]" strokeWidth={2.4} fill="currentColor" />
            <span className="absolute inset-0 -translate-x-full bg-white/40 blur-md transition-transform duration-700 group-hover:translate-x-full" />
          </span>
          <span className="leading-none">
            <span className="block font-display text-lg font-black tracking-[0.24em] text-white">POWVAZ</span>
            <span className="mt-1 block font-display text-[0.72rem] font-bold tracking-[0.5em] text-volt text-glow">
              2K26
            </span>
          </span>
        </a>

        {/* center links */}
        <nav className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={(e) => {
                e.preventDefault();
                go(l.id);
              }}
              className="group relative rounded-full px-4 py-2 font-display text-[0.72rem] font-semibold tracking-[0.22em] text-[#c2d8f0] uppercase transition-colors hover:text-white"
            >
              {l.label}
              <span className="absolute inset-x-3 bottom-1 h-px origin-left scale-x-0 bg-volt shadow-[0_0_10px_rgba(0,179,255,0.9)] transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        {/* right cluster */}
        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-400/10 px-3 py-1.5 text-[0.68rem] font-semibold tracking-[0.16em] text-emerald-300 uppercase xl:inline-flex">
            <span className="h-2 w-2 rounded-full bg-emerald-400 pulse-dot" />
            Registrations Open
          </span>
          <button
            onClick={() => go("register")}
            className="btn-volt hidden px-5 py-2.5 text-[0.72rem] sm:inline-flex"
          >
            Register Now
          </button>
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-lg border border-volt/35 text-volt lg:hidden"
          >
            <span className="flex flex-col gap-1.5">
              <span className={cn("block h-0.5 w-5 bg-current transition-transform", open && "translate-y-2 rotate-45")} />
              <span className={cn("block h-0.5 w-5 bg-current transition-opacity", open && "opacity-0")} />
              <span className={cn("block h-0.5 w-5 bg-current transition-transform", open && "-translate-y-2 -rotate-45")} />
            </span>
          </button>
        </div>
      </div>

      {/* scroll progress */}
      <div className="relative h-[2px] w-full bg-volt/10">
        <div
          className="h-full bg-gradient-to-r from-transparent via-volt to-[#7fe2ff] shadow-[0_0_12px_rgba(0,179,255,0.9)] transition-[width] duration-150"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      {/* mobile drawer */}
      <div
        className={cn(
          "overflow-hidden border-b border-volt/20 bg-[#050d1f]/95 backdrop-blur-xl transition-[max-height,opacity] duration-400 lg:hidden",
          open ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="flex flex-col gap-1 px-5 py-4">
          {LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className="flex items-center justify-between rounded-lg border border-transparent px-3 py-3 text-left font-display text-xs tracking-[0.2em] text-[#cfe3f7] uppercase transition-colors hover:border-volt/30 hover:bg-volt/10"
            >
              {l.label}
              <span className="text-volt">→</span>
            </button>
          ))}
          <button onClick={() => go("register")} className="btn-volt mt-2 px-5 py-3 text-[0.72rem]">
            Register Now
          </button>
        </div>
      </div>
    </header>
  );
}
