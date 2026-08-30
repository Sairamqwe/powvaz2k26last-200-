import { ArrowRight, BadgeIndianRupee, CalendarDays, MapPin, Users, Zap } from "lucide-react";
import Countdown from "./Countdown";
import Reveal from "./Reveal";
import { EVENTS, SITE } from "@/lib/site";
import { scrollToId } from "@/hooks/useHashRoute";

const TICKER = [
  "Paper Presentation",
  "Project Expo",
  "Tech Event Certificates",
  "Association of EEE",
  "Pollachi",
  "17 Sep 2026",
  "Register Now",
  "Open to All Engineering Students",
];

export default function Hero() {
  return (
    <section id="home" className="relative z-10 pt-[72px] pb-0 sm:pt-[104px]">
      <div className="mx-auto max-w-[1340px] px-4 sm:px-7">
        {/* mobile single-column hero */}
        <div className="grid gap-8 pt-8 pb-14 sm:pb-16 lg:grid-cols-[1.12fr_0.88fr] lg:gap-14 lg:pt-16 lg:pb-24">
          {/* title block */}
          <div className="order-1 min-w-0">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-volt/35 bg-volt/10 px-3.5 py-1.5 font-display text-[0.6rem] tracking-[0.22em] text-[#bfeeff] uppercase shadow-[0_0_24px_-6px_rgba(0,179,255,0.7)] sm:px-4 sm:py-2 sm:text-[0.7rem] sm:tracking-[0.28em]">
                <Zap className="h-3 w-3 text-volt sm:h-3.5 sm:w-3.5" fill="currentColor" />
                National Level Technical Symposium
                <Zap className="h-3 w-3 text-volt sm:h-3.5 sm:w-3.5" fill="currentColor" />
              </span>
            </Reveal>

            <h1 className="mt-5 leading-[0.88]">
              <Reveal delay={60}>
                <span className="relative block font-display text-[clamp(3.2rem,16vw,7.5rem)] font-black tracking-[0.01em] break-words">
                  <span
                    className="title-current block"
                  >
                    POWVAZ 2K26
                  </span>
                </span>
              </Reveal>
            </h1>

            <Reveal delay={100}>
              <div className="mt-4 flex flex-wrap items-center gap-2.5 sm:gap-3">
                <span className="h-px w-10 bg-volt/60 sm:w-14" />
                <p className="font-display text-[0.82rem] tracking-[0.16em] text-[#cfe6fb] uppercase sm:text-sm sm:tracking-[0.2em]">
                  2.0 <span className="text-volt/60">|</span> National Level Technical Symposium
                </p>
              </div>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-5 max-w-xl text-[0.93rem] leading-relaxed text-mist sm:mt-6 sm:text-[1.05rem]">
                P.A. College of Engineering and Technology, Pollachi presents the second edition of POWVAZ — a platform for innovation, competition and technical excellence.
              </p>
            </Reveal>

            <Reveal delay={220}>
              <div className="mt-5 grid grid-cols-2 gap-2 sm:mt-7 sm:grid-cols-2 sm:gap-3">
                <a
                  href={SITE.googleCalendarUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="glass glass-hover group flex items-center gap-2 rounded-lg px-2.5 py-2 transition-all sm:px-3 sm:py-2.5"
                >
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md border border-volt/30 bg-volt/10 text-volt sm:h-9 sm:w-9 sm:rounded-lg">
                    <CalendarDays className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-[0.46rem] tracking-[0.22em] text-mist/70 uppercase sm:text-[0.54rem] sm:tracking-[0.3em]">
                      Date
                    </span>
                    <span className="block truncate text-[0.72rem] font-semibold text-white sm:text-xs">{SITE.eventDate}</span>
                  </span>
                </a>
                <a
                  href={SITE.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="glass glass-hover group flex items-center gap-2 rounded-lg px-2.5 py-2 transition-all sm:px-3 sm:py-2.5"
                >
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md border border-volt/30 bg-volt/10 text-volt sm:h-9 sm:w-9 sm:rounded-lg">
                    <MapPin className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-[0.46rem] tracking-[0.22em] text-mist/70 uppercase sm:text-[0.54rem] sm:tracking-[0.3em]">
                      Venue
                    </span>
                    <span className="block truncate text-[0.72rem] font-semibold text-white sm:text-xs">{SITE.venue}</span>
                  </span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={260}>
              <div className="mt-5 flex flex-wrap gap-2 sm:mt-7 sm:gap-2.5">
                <span className="pill border-volt/60 bg-volt/12 font-display text-[0.58rem] tracking-[0.1em] sm:text-[0.66rem] sm:tracking-[0.14em]">
                  <BadgeIndianRupee className="h-3 w-3 text-volt sm:h-3.5 sm:w-3.5" />
                  ₹{SITE.fee} / Participant
                </span>
                <span className="pill border-sky-300/25 bg-sky-400/6 font-display text-[0.58rem] tracking-[0.1em] sm:text-[0.66rem] sm:tracking-[0.14em]">
                  <Users className="h-3 w-3 text-volt sm:h-3.5 sm:w-3.5" />
                  Open to All Engineering Students
                </span>
              </div>
            </Reveal>

            <Reveal delay={300}>
              <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-9 sm:gap-3.5">
                <button onClick={() => scrollToId("register")} className="btn-volt px-6 py-3 text-[0.72rem] sm:px-7 sm:py-3.5 sm:text-[0.78rem]">
                  Register Now <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </button>
                <button onClick={() => scrollToId("events")} className="btn-ghost px-6 py-3 text-[0.68rem] sm:px-7 sm:py-3.5 sm:text-[0.74rem]">
                  View Events
                </button>
              </div>
            </Reveal>
          </div>

          {/* countdown + stats — placed second on mobile */}
          <div className="order-2 flex flex-col gap-4 lg:order-3">
            <Countdown />
            <Reveal delay={300}>
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {[
                  { n: String(EVENTS.length), l: "Total Events" },
                  { n: "500+", l: "Seats" },
                  { n: "17", l: "Sep 2026" },
                ].map((s) => (
                  <div key={s.l} className="glass rounded-xl px-2 py-3 text-center sm:px-3 sm:py-4">
                    <div className="font-display text-xl font-black text-white text-glow sm:text-2xl">{s.n}</div>
                    <div className="mt-0.5 font-display text-[0.48rem] tracking-[0.2em] text-mist/80 uppercase sm:mt-1 sm:text-[0.52rem] sm:tracking-[0.24em]">{s.l}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        {/* ticker */}
        <div className="relative z-10 mt-8 overflow-hidden border-y border-volt/20 bg-[#04101f]/70 py-2.5 backdrop-blur-sm sm:mt-10 sm:py-3">
          <div className="ticker flex w-max gap-6 pr-6 sm:gap-10 sm:pr-10">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex shrink-0 items-center gap-6 sm:gap-10">
                {TICKER.map((t) => (
                  <span key={t + dup} className="flex items-center gap-6 font-display text-[0.58rem] tracking-[0.2em] text-[#8fb6d8] uppercase sm:gap-10 sm:text-[0.68rem] sm:tracking-[0.3em]">
                    <Zap className="h-3 w-3 text-volt sm:h-3.5 sm:w-3.5" fill="currentColor" />
                    {t}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
