import { ArrowUp, AtSign, Mail, MessageCircle, Send, Zap } from "lucide-react";
import { navigate, scrollToId } from "@/hooks/useHashRoute";
import { SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="relative z-10 mt-6 border-t border-volt/20 bg-[#04101f]/80 backdrop-blur-md">
      <div className="mx-auto max-w-[1340px] px-4 py-10 sm:px-7 sm:py-14">
        <div className="grid gap-8 sm:gap-10 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <button
              onClick={() => {
                navigate("home");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="flex items-center gap-3 text-left"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-[#8ceeff] via-volt to-[#0066a8] shadow-[0_0_26px_rgba(0,179,255,0.65)]">
                <Zap className="h-6 w-6 text-[#04101f]" fill="currentColor" strokeWidth={2.4} />
              </span>
              <span className="font-display text-lg font-black tracking-[0.2em] text-white">
                POWVAZ <span className="text-volt text-glow">2K26</span>
              </span>
            </button>
            <p className="mt-5 max-w-sm text-[0.9rem] leading-relaxed text-mist">
              {SITE.department}
              <br />
              {SITE.venueFull}
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {[
                { icon: Mail, label: "Email the committee", href: "mailto:powvaz2k26in2.0@gmail.com" },
                { icon: AtSign, label: "Instagram handle", href: "#/" },
                { icon: MessageCircle, label: "WhatsApp the coordinator", href: "https://wa.me/918610456586" },
                { icon: Send, label: "Telegram announcements", href: "#/" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  onClick={(e) => {
                    if (s.href === "#/") e.preventDefault();
                  }}
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-lg border border-volt/25 text-mist transition-all duration-300 hover:-translate-y-0.5 hover:border-volt hover:text-volt hover:shadow-[0_0_22px_-6px_rgba(0,179,255,0.9)]"
                >
                  <s.icon className="h-4.5 w-4.5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="font-display text-[0.6rem] tracking-[0.34em] text-volt uppercase">Navigate</p>
            <ul className="mt-5 space-y-2.5 text-[0.9rem]">
              {["about", "events", "register", "contact"].map((id) => (
                <li key={id}>
                  <button
                    onClick={() => scrollToId(id)}
                    className="group inline-flex items-center gap-2 text-mist transition-colors hover:text-white"
                  >
                    <span className="h-px w-3 bg-volt/50 transition-all duration-300 group-hover:w-6 group-hover:bg-volt" />
                    <span className="capitalize">{id}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-[0.6rem] tracking-[0.34em] text-volt uppercase">Snapshot</p>
            <ul className="mt-5 space-y-3 text-[0.86rem] text-mist">
              <li className="flex justify-between gap-4 border-b border-volt/10 pb-2">
                <span>Event date</span> <span className="text-white">{SITE.eventDate}</span>
              </li>
              <li className="flex justify-between gap-4 border-b border-volt/10 pb-2">
                <span>Entry fee</span> <span className="text-white">₹{SITE.fee} / head</span>
              </li>
              <li className="flex justify-between gap-4 border-b border-volt/10 pb-2">
                <span>Technical events</span> <span className="text-white">04</span>
              </li>
              <li className="flex justify-between gap-4">
                <span>Portal closes</span> <span className="text-amber-300">13 Sep 2026</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-volt/12 pt-6 sm:flex-row">
          <p className="text-center text-[0.78rem] text-mist/70 sm:text-left">
            © {new Date().getFullYear()} POWVAZ 2K26 · Association of EEE, P.A. College of Engineering &amp;
            Technology, Pollachi. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <button
              onClick={() => navigate("login")}
              className="font-display text-[0.58rem] tracking-[0.26em] text-mist/55 uppercase transition-colors hover:text-volt"
            >
              Admin
            </button>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="grid h-9 w-9 place-items-center rounded-lg border border-volt/35 text-volt transition-all hover:-translate-y-0.5 hover:bg-volt/12"
              aria-label="Back to top"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
