import { Clock3, TriangleAlert } from "lucide-react";
import useCountdown from "@/hooks/useCountdown";
import { SITE } from "@/lib/site";
import Reveal from "./Reveal";

function Unit({ value, label, danger }: { value: number; label: string; danger: boolean }) {
  const pad = String(value).padStart(2, "0");
  return (
    <div
      className={`corner-cut relative overflow-hidden rounded-xl border px-2 py-3 text-center transition-colors sm:px-3 sm:py-4 ${
        danger ? "border-amber-300/45 bg-amber-400/10" : "border-volt/30 bg-[#061227]/80"
      }`}
    >
      <div
        key={pad}
        className={`digit-in font-display text-3xl leading-none font-black tabular-nums sm:text-[2.6rem] ${
          danger ? "text-amber-200" : "text-white text-glow"
        }`}
      >
        {pad}
      </div>
      <div className="mt-2 font-display text-[0.48rem] tracking-[0.12em] text-mist/80 uppercase sm:text-[0.62rem] sm:tracking-[0.28em]">
        {label}
      </div>
      <span className="pointer-events-none absolute inset-y-0 -left-full w-1/2 skew-x-12 bg-gradient-to-r from-transparent via-volt/12 to-transparent sweep-line" />
    </div>
  );
}

/** Glowing glass card counting down to the registration deadline. */
export default function Countdown() {
  const t = useCountdown(SITE.deadline);
  const danger = t.days <= 1;

  return (
    <Reveal delay={220}>
      <div className="mb-2.5 text-center sm:text-left sm:mb-2">
        <p className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/50 bg-rose-500/15 px-2.5 py-1.5 font-display text-[0.65rem] leading-snug font-bold tracking-[0.1em] text-rose-300 uppercase shadow-[0_0_16px_rgba(244,63,94,0.25)] sm:px-3.5 sm:py-2 sm:text-[0.72rem] sm:tracking-[0.16em] sm:leading-normal">
          <TriangleAlert className="h-3.5 w-3.5 shrink-0 text-rose-400 sm:h-4 sm:w-4" />
          <span className="break-keep">No on-spot registration will be taken</span>
        </p>
      </div>
      <div className="glass corner-cut relative rounded-2xl p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 font-display text-[0.68rem] tracking-[0.4em] text-volt uppercase">
              <Clock3 className="h-3.5 w-3.5" />
              Shutdown In
            </div>
            <p className="mt-2 text-sm text-mist">{t.done ? "Portal closed — see you at the arena" : "POWVAZ portal closes soon"}</p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-2.5 py-1 text-[0.58rem] font-semibold tracking-[0.16em] text-emerald-300 uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 pulse-dot" /> Live
          </span>
        </div>

        <div className="mt-5 grid grid-cols-4 gap-2 sm:gap-3">
          <Unit value={t.days} label="Days" danger={danger} />
          <Unit value={t.hours} label="Hours" danger={danger} />
          <Unit value={t.minutes} label="Minutes" danger={danger} />
          <Unit value={t.seconds} label="Seconds" danger={danger} />
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-volt/15 pt-4">
          <span className="font-display text-[0.62rem] tracking-[0.2em] text-[#d7e8fa] uppercase">
            Deadline: {SITE.deadlineLabel}
          </span>
          <span className="inline-flex items-center gap-1.5 text-[0.7rem] text-amber-300/90">
            <TriangleAlert className="h-3.5 w-3.5" />
            ₹{SITE.fee} · limited slots
          </span>
        </div>
      </div>
    </Reveal>
  );
}
