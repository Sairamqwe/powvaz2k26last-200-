import type { ReactNode } from "react";
import Reveal from "./Reveal";
import { cn } from "@/utils/cn";

/** Section label pill + two-tone Orbitron heading + supporting line. */
export default function SectionHead({
  badge,
  lead,
  accent,
  sub,
  align = "left",
  className,
}: {
  badge: ReactNode;
  lead: string;
  accent: string;
  sub?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <Reveal>
        <span className="pill font-display uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-volt shadow-[0_0_10px_2px_rgba(0,179,255,0.9)]" />
          {badge}
        </span>
      </Reveal>
      <Reveal delay={80}>
        <h2 className="mt-5 text-4xl leading-[1.05] font-black tracking-tight uppercase sm:text-5xl lg:text-[3.6rem]">
          <span className="text-white">{lead} </span>
          <span className="text-volt-gradient">{accent}</span>
        </h2>
      </Reveal>
      {sub && (
        <Reveal delay={150}>
          <p
            className={cn(
              "mt-5 text-base leading-relaxed text-mist/90 sm:text-[1.05rem]",
              align === "center" && "mx-auto"
            )}
          >
            {sub}
          </p>
        </Reveal>
      )}
    </div>
  );
}
