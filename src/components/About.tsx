import { Award, Cpu, GraduationCap, Lightbulb, Sparkles, Trophy, Users2, Zap } from "lucide-react";
import Reveal from "./Reveal";
import { SITE } from "@/lib/site";

const PILLARS = [
  {
    icon: Lightbulb,
    title: "Ideas that move industry",
    text: "Research ideas, working models and prototypes judged on originality, feasibility and execution.",
  },
  {
    icon: Cpu,
    title: "Practical, hands-on pressure",
    text: "Debug live circuits, answer rapid-fire technical rounds, defend your design in front of faculty.",
  },
  {
    icon: Trophy,
    title: "Recognition & rewards",
    text: "Participant certificates are for Paper Presentation and Project Expo registrants, with prizes and trophies for winners.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative z-10 scroll-mt-24 py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-[1340px] px-4 sm:px-7">
        <div className="grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* left */}
          <div>
            <Reveal>
              <span className="pill font-display uppercase">
                <Sparkles className="h-3.5 w-3.5 text-volt" />
                About The Symposium
              </span>
            </Reveal>

            <Reveal delay={70}>
              <h2 className="mt-4 text-3xl leading-[1.05] font-black tracking-tight uppercase sm:text-4xl lg:text-[3.5rem] lg:leading-[1.03]">
                <span className="text-white">Where Ideas </span>
                <span className="text-volt-gradient">Meet Innovation</span>
              </h2>
            </Reveal>

            <Reveal delay={140}>
              <div className="mt-5 space-y-4 text-[0.93rem] leading-relaxed text-mist sm:text-[0.98rem]">
                <p>
                  POWVAZ 2K26 <span className="font-display font-bold text-white">· 2.0</span> is the{" "}
                  <strong className="font-semibold text-white">second edition</strong> of the departmental flagship
                  technical symposium of the Department of Electrical &amp; Electronics Engineering at P.A. College of
                  Engineering &amp; Technology, Pollachi. Built by students, for students, it brings together innovators
                  from engineering colleges across the state on one electric day of competition.
                </p>
                <p>
                  The core technical events, Paper Presentation and Project Expo, run across the day, judged by faculty
                  and industry guests. Entry is a flat{" "}
                  <span className="rounded-md bg-volt/12 px-1.5 py-0.5 font-display font-bold text-volt text-glow">
                    ₹{SITE.fee} per head
                  </span>
                  .
                </p>
                <p>
                  Register for one event or for as many as you can handle. Bring your team, bring your working model,
                  bring your best question — the portal shuts at 13 Sep 2026, 12:30 PM IST.
                </p>
              </div>
            </Reveal>

            <div className="mt-6 divide-y divide-volt/12 border-y border-volt/12">
              {PILLARS.map((p, i) => (
                <Reveal key={p.title} delay={200 + i * 80}>
                  <div className="group flex items-start gap-3 py-3.5 transition-colors hover:bg-volt/6 sm:gap-4 sm:py-4">
                    <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-volt/30 bg-[#061227] text-volt transition-all duration-300 group-hover:border-volt group-hover:shadow-[0_0_22px_-4px_rgba(0,179,255,0.9)] sm:h-10 sm:w-10">
                      <p.icon className="h-4 w-4 sm:h-5 sm:w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-xs font-bold tracking-[0.1em] text-white uppercase sm:text-sm">{p.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-mist/85 sm:text-sm">{p.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* right: association card — full width on mobile, natural width on desktop */}
          <Reveal delay={160}>
            <div className="glass corner-cut relative w-full flex flex-col overflow-hidden rounded-2xl p-6 sm:p-8 lg:p-9">
              <div
                className="pointer-events-none absolute -top-24 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-volt/25 blur-3xl"
                aria-hidden
              />
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-[#8ceeff] via-volt to-[#0066a8] shadow-[0_0_36px_rgba(0,179,255,0.75)] float-slow sm:h-16 sm:w-16">
                <Zap className="h-7 w-7 text-[#04101f] sm:h-8 sm:w-8" strokeWidth={2.5} fill="currentColor" />
              </span>

              <div className="mt-5 sm:mt-7">
                <p className="font-display text-[0.62rem] tracking-[0.42em] text-white/75 uppercase">Association of</p>
                <p className="mt-1 font-display text-4xl font-black tracking-[0.14em] text-volt text-glow sm:text-5xl">EEE</p>
              </div>

              <div className="my-5 h-px w-full bg-gradient-to-r from-transparent via-volt/55 to-transparent sm:my-7" />

              <p className="font-display text-[0.6rem] tracking-[0.4em] text-mist/75 uppercase">Proudly Presents</p>
              <p className="mt-2 font-display text-2xl leading-tight font-black tracking-[0.06em] text-white sm:mt-3 sm:text-3xl">
                POWVAZ <span className="text-volt-gradient">2K26</span>
              </p>
              <p className="mt-1.5 text-sm text-mist">National Level Technical Symposium</p>

              <div className="mt-4 space-y-1 rounded-xl border border-volt/20 bg-[#050f22]/70 p-3 sm:mt-6 sm:p-4">
                <p className="font-display text-[0.65rem] leading-relaxed font-bold tracking-[0.14em] text-white uppercase sm:text-[0.7rem] sm:tracking-[0.18em]">
                  P.A. College of Engineering and Technology
                </p>
                <p className="font-display text-[0.65rem] tracking-[0.3em] text-volt uppercase sm:text-[0.7rem] sm:tracking-[0.34em]">Pollachi</p>
              </div>

              <div className="mt-4 space-y-2.5 border-t border-volt/15 pt-4 sm:mt-6 sm:space-y-3 sm:pt-5">
                {[
                  { icon: GraduationCap, text: `${SITE.eventDate}` },
                  { icon: Users2, text: "Open to All Engineering Students" },
                  { icon: Award, text: "Certificates for technical events & prizes" },
                ].map((r) => (
                  <div key={r.text} className="flex items-center gap-3 text-xs text-[#d6e8fa] sm:text-sm">
                    <r.icon className="h-4 w-4 shrink-0 text-volt" />
                    {r.text}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
