import { BookOpen, Brain, Cpu, Gamepad2, Lock, MoveRight, Sparkles, Zap } from "lucide-react";
import Reveal from "./Reveal";
import { FUN_EVENTS, PRIMARY_TECH_EVENTS, SECONDARY_TECH_EVENTS } from "@/lib/site";
import { scrollToId } from "@/hooks/useHashRoute";
import { cn } from "@/utils/cn";

const ICONS = { book: BookOpen, cpu: Cpu, brain: Brain, zap: Zap, gamepad: Gamepad2 } as const;

export default function Events() {
  const pickTech = (id: string) => {
    window.dispatchEvent(new CustomEvent("powvaz:select-event", { detail: id }));
    scrollToId("register");
  };

  const goRegister = () => {
    scrollToId("register");
  };

  return (
    <section id="events" className="relative z-10 scroll-mt-24 py-14 sm:py-20 lg:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-volt/45 to-transparent"
      />
      <div className="mx-auto max-w-[1340px] px-4 sm:px-7">

        {/* heading */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Reveal>
              <span className="pill font-display uppercase">
                <span className="text-base leading-none">🏆</span>
                Compete &amp; Win
              </span>
            </Reveal>
            <Reveal delay={70}>
              <h2 className="mt-4 text-3xl leading-[1.05] font-black tracking-tight uppercase sm:text-4xl lg:text-[3.5rem] lg:leading-[1.03]">
                <span className="text-white">Events </span>
                <span className="text-volt-gradient">&amp; Challenges</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={140}>
            <p className="text-[0.93rem] leading-relaxed text-mist lg:max-w-sm lg:text-right">
              Select Paper Presentation or Project Expo to unlock the rest of the technical events and Fun Events!
            </p>
          </Reveal>
        </div>

        {/* ---------------- TECHNICAL EVENTS ---------------- */}
        <div className="mt-10 sm:mt-12">
          <div className="mb-4 flex flex-col gap-2">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-volt shadow-[0_0_10px_2px_rgba(0,179,255,0.9)]" />
              <h3 className="font-display text-base font-black tracking-[0.14em] text-white uppercase sm:text-lg sm:tracking-[0.16em]">
                Technical Events
              </h3>
            </div>
            <p className="flex items-start gap-1.5 rounded-lg border border-amber-400/35 bg-amber-400/10 px-3 py-2 text-[0.72rem] font-semibold leading-snug text-amber-200">
              <span className="shrink-0">📜</span>
              <span>* Only participants registered for Paper Presentation or Project Expo get participant certificates</span>
            </p>
          </div>

          {/* primary — always open */}
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
            {PRIMARY_TECH_EVENTS.map((ev, i) => {
              const Icon = ICONS[ev.icon];
              return (
                <Reveal key={ev.id} delay={i * 90}>
                  <article
                    onClick={() => pickTech(ev.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && pickTech(ev.id)}
                    className={cn(
                      "glass glass-hover corner-cut group relative flex h-full cursor-pointer flex-col rounded-2xl p-5 sm:p-6 lg:p-8",
                      ev.highlight && "border-volt/55 shadow-[0_0_0_1px_rgba(0,179,255,0.4),0_30px_90px_-30px_rgba(0,179,255,0.95)]"
                    )}
                  >
                    {ev.highlight && (
                      <span
                        aria-hidden
                        className="pointer-events-none absolute -inset-px rounded-2xl bg-[radial-gradient(120%_80%_at_50%_0%,rgba(0,179,255,0.22),transparent_65%)]"
                      />
                    )}
                    <div className="flex items-start justify-between gap-3">
                      <span className={cn(
                        "grid h-12 w-12 place-items-center rounded-xl border transition-all duration-300 sm:h-14 sm:w-14",
                        "border-volt/35 bg-[#061227] text-volt",
                        "group-hover:border-volt group-hover:shadow-[0_0_28px_-4px_rgba(0,179,255,0.95)]"
                      )}>
                        <Icon className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={1.9} />
                      </span>
                      <div className="flex items-center gap-1.5 sm:gap-2">
                        <span className="rounded-full border border-volt/25 bg-volt/8 px-2 py-1 font-display text-[0.5rem] tracking-[0.16em] text-[#b6dcf5] uppercase sm:px-2.5 sm:text-[0.55rem] sm:tracking-[0.2em]">
                          {ev.tag}
                        </span>
                        <span className="font-display text-[0.55rem] tracking-[0.24em] text-mist/45 uppercase sm:text-[0.6rem] sm:tracking-[0.3em]">
                          0{i + 1}
                        </span>
                      </div>
                    </div>

                    <h3 className="mt-4 font-display text-lg leading-tight font-black tracking-[0.04em] text-white uppercase sm:mt-6 sm:text-xl lg:text-[1.55rem]">
                      {ev.title}
                    </h3>
                    <p className="mt-2 text-[0.88rem] leading-relaxed text-[#d3e6f9] sm:mt-3 sm:text-[0.95rem]">{ev.subtitle}</p>

                    <div className="my-4 h-px w-full bg-gradient-to-r from-volt/55 via-volt/15 to-transparent sm:my-5" />

                    <p className="text-[0.85rem] leading-relaxed text-mist/85 sm:text-[0.9rem]">{ev.description}</p>

                    <span className="mt-5 inline-flex items-center gap-2 font-display text-[0.62rem] tracking-[0.2em] text-volt uppercase sm:mt-6 sm:text-[0.66rem] sm:tracking-[0.24em]">
                      Select &amp; register
                      <MoveRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1.5 sm:h-4 sm:w-4" />
                    </span>
                  </article>
                </Reveal>
              );
            })}
          </div>

          {/* secondary — locked until a primary event is chosen (in the registration form) */}
          <div className="mt-4 rounded-2xl border border-amber-400/25 bg-amber-400/[0.04] p-4 sm:mt-5 sm:p-5">
            <p className="flex items-center gap-2 font-display text-[0.62rem] tracking-[0.16em] text-amber-200 uppercase sm:text-[0.68rem] sm:tracking-[0.2em]">
              <Lock className="h-3.5 w-3.5" /> Unlocks after selecting Paper Presentation or Project Expo
            </p>
            <div className="mt-3 grid gap-4 sm:grid-cols-2 sm:gap-5">
              {SECONDARY_TECH_EVENTS.map((ev, i) => {
                const Icon = ICONS[ev.icon];
                return (
                  <Reveal key={ev.id} delay={i * 90}>
                    <article
                      onClick={goRegister}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && goRegister()}
                      className="glass glass-hover corner-cut group relative flex h-full cursor-pointer flex-col rounded-2xl border-amber-400/25 p-5 opacity-90 sm:p-6 lg:p-8"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <span className="grid h-12 w-12 place-items-center rounded-xl border border-amber-400/35 bg-[#061227] text-amber-300 transition-all duration-300 group-hover:border-amber-300 group-hover:shadow-[0_0_28px_-4px_rgba(251,191,36,0.7)] sm:h-14 sm:w-14">
                          <Icon className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={1.9} />
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/35 bg-amber-400/10 px-2 py-1 font-display text-[0.5rem] tracking-[0.16em] text-amber-200 uppercase sm:px-2.5 sm:text-[0.55rem] sm:tracking-[0.2em]">
                          <Lock className="h-2.5 w-2.5 sm:h-3 sm:w-3" /> Locked
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-lg leading-tight font-black tracking-[0.04em] text-white uppercase sm:mt-6 sm:text-xl lg:text-[1.55rem]">
                        {ev.title}
                      </h3>
                      <p className="mt-2 text-[0.88rem] leading-relaxed text-[#d3e6f9] sm:mt-3 sm:text-[0.95rem]">{ev.subtitle}</p>

                      <div className="my-4 h-px w-full bg-gradient-to-r from-amber-400/50 via-amber-400/15 to-transparent sm:my-5" />

                      <p className="text-[0.85rem] leading-relaxed text-mist/85 sm:text-[0.9rem]">{ev.description}</p>

                      <span className="mt-5 inline-flex items-center gap-2 font-display text-[0.62rem] tracking-[0.2em] text-amber-300 uppercase sm:mt-6 sm:text-[0.66rem] sm:tracking-[0.24em]">
                        Select a primary event to unlock
                        <MoveRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1.5 sm:h-4 sm:w-4" />
                      </span>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>

        {/* ---------------- NON-TECHNICAL EVENTS (FUN EVENTS) ---------------- */}
        <div className="mt-10 sm:mt-14">
          <div className="mb-4 flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_10px_2px_rgba(251,191,36,0.9)]" />
            <h3 className="font-display text-base font-black tracking-[0.14em] text-white uppercase sm:text-lg sm:tracking-[0.16em]">
              Non-Technical Events
            </h3>
          </div>

          <Reveal delay={120}>
            <article
              onClick={goRegister}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && goRegister()}
              className="glass glass-hover corner-cut group relative flex cursor-pointer flex-col gap-4 rounded-2xl border-amber-400/30 p-5 opacity-90 sm:flex-row sm:items-center sm:justify-between sm:p-6 lg:p-7"
            >
              <div className="flex items-start gap-3 sm:gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-amber-400/40 bg-[#0a1424] text-amber-300 sm:h-14 sm:w-14">
                  <Gamepad2 className="h-6 w-6 sm:h-7 sm:w-7" />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                    <h3 className="font-display text-base font-bold tracking-[0.1em] text-white uppercase sm:text-lg sm:tracking-[0.12em]">
                      {FUN_EVENTS[0].title}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/10 px-2 py-1 font-display text-[0.5rem] tracking-[0.2em] text-amber-200 uppercase sm:px-2.5 sm:text-[0.55rem] sm:tracking-[0.24em]">
                      <Lock className="h-2.5 w-2.5 text-amber-300 sm:h-3 sm:w-3" /> Locked Add-on
                    </span>
                  </div>
                  <p className="mt-1.5 text-[0.82rem] leading-relaxed text-mist sm:mt-2 sm:text-sm">
                    {FUN_EVENTS[0].description} Stays locked until at least one of{" "}
                    <strong className="text-white">Paper Presentation</strong> or{" "}
                    <strong className="text-white">Project Expo</strong> is selected in the registration form.
                  </p>
                  <p className="mt-2 flex items-start gap-1.5 rounded-lg border border-emerald-400/35 bg-emerald-400/10 px-2.5 py-2 text-[0.72rem] font-semibold leading-snug text-emerald-200">
                    <span className="shrink-0">🏅</span>
                    <span>* Only the winners will receive certificates for the non-technical events.</span>
                  </p>
                </div>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  goRegister();
                }}
                className="btn-volt shrink-0 self-start px-4 py-2.5 text-[0.65rem] sm:self-auto sm:px-5 sm:text-[0.68rem]"
              >
                <Sparkles className="h-3.5 w-3.5" /> Register &amp; Unlock
              </button>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
