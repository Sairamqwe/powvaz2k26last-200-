import { Calendar, MapPin, Navigation, Phone, Star } from "lucide-react";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import { SITE, STUDENTS } from "@/lib/site";

const telHref = (p: string) => `tel:+91${p.replace(/\D/g, "")}`;

export default function Contact() {
  return (
    <section id="contact" className="relative z-10 scroll-mt-24 py-14 sm:py-20 lg:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-volt/45 to-transparent"
      />
      <div className="mx-auto max-w-[1340px] px-4 sm:px-7">
        <SectionHead
          badge={
            <>
              <span className="text-base leading-none">📞</span> Get in Touch
            </>
          }
          lead="CONTACT"
          accent="US"
          sub="Questions about events, team sizes, payment or travel? The coordination team answers within a few hours — call or WhatsApp any name below."
        />

        <div className="mt-8 sm:mt-12">
          {/* students */}
          <Reveal delay={110}>
            <div className="glass glass-hover w-full rounded-2xl p-5 sm:p-8">
              <div className="flex items-center gap-3 sm:gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-volt/35 bg-[#061227] p-2.5 text-volt sm:h-12 sm:w-12 sm:p-3">
                  <Star className="h-5 w-5 sm:h-6 sm:w-6" />
                </span>
                <h3 className="font-display text-base font-black tracking-[0.1em] text-white uppercase sm:text-lg sm:tracking-[0.12em]">
                  Student Coordinators
                </h3>
              </div>

              <div className="mt-5 space-y-2.5 sm:mt-7 sm:space-y-3">
                {STUDENTS.map((s) => (
                  <a
                    key={s.name}
                    href={telHref(s.phone)}
                    className="group flex items-center gap-3 rounded-xl border border-volt/18 bg-[#050f22]/70 px-3 py-3 transition-all duration-300 hover:border-volt/70 hover:bg-volt/8 sm:gap-4 sm:px-4 sm:py-3.5"
                  >
                    <span className="relative grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-full border border-volt/50 bg-gradient-to-br from-[#0a2244] via-[#071a33] to-[#04101f] font-display text-xs font-black tracking-[0.05em] text-volt shadow-[0_0_22px_-4px_rgba(0,179,255,0.85)] transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_0_30px_-2px_rgba(0,179,255,1)] sm:h-12 sm:w-12 sm:text-sm">
                      {"photo" in s && s.photo ? (
                        <img
                          src={s.photo}
                          alt={`${s.name}, ${s.role}`}
                          className="absolute inset-0 h-full w-full object-cover object-[50%_25%]"
                          loading="lazy"
                          onError={(event) => {
                            event.currentTarget.style.display = "none";
                          }}
                        />
                      ) : null}
                      <span aria-hidden>{s.initials}</span>
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[0.93rem] font-semibold text-white sm:text-[0.98rem]">{s.name}</span>
                      <span className="mt-0.5 block font-display text-[0.52rem] tracking-[0.2em] text-mist/70 uppercase sm:text-[0.56rem] sm:tracking-[0.24em]">
                        {s.role}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-volt/35 px-2.5 py-1.5 font-display text-[0.65rem] font-bold tracking-[0.08em] text-volt transition-all group-hover:bg-volt group-hover:text-[#04101f] sm:gap-2 sm:px-3 sm:text-[0.72rem] sm:tracking-[0.1em]">
                      <Phone className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                      {s.phone}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* venue strip & Google Connect */}
        <Reveal delay={180}>
          <div className="mt-4 overflow-hidden rounded-2xl border border-volt/22 bg-[#050f22]/80 sm:mt-5">
            <div className="flex flex-col items-start justify-between gap-4 p-4 sm:flex-row sm:items-center sm:p-6">
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-volt/35 bg-volt/10 text-volt">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-[0.6rem] tracking-[0.3em] text-mist/75 uppercase">Venue &amp; Location</p>
                  <p className="mt-1 text-[1rem] font-semibold text-white">{SITE.venueFull}</p>
                  <p className="mt-0.5 text-[0.82rem] text-mist/80">
                    {SITE.eventDate} · Reporting desk opens 8:30 AM at the EEE department entrance
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <a
                  href={SITE.mapDirectionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-volt px-3.5 py-2 text-[0.6rem] sm:px-4 sm:py-2.5 sm:text-[0.64rem]"
                >
                  <Navigation className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> Directions
                </a>
                <a
                  href={SITE.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ghost px-3.5 py-2 text-[0.6rem] sm:px-4 sm:py-2.5 sm:text-[0.64rem]"
                >
                  <MapPin className="h-3.5 w-3.5 text-volt sm:h-4 sm:w-4" /> Google Maps
                </a>
                <a
                  href={SITE.googleCalendarUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ghost px-3.5 py-2 text-[0.6rem] sm:px-3.5 sm:py-2.5 sm:text-[0.64rem]"
                >
                  <Calendar className="h-3.5 w-3.5 text-volt sm:h-4 sm:w-4" /> Calendar
                </a>
              </div>
            </div>

            {/* Embedded Google Map with Quick Controls Overlay */}
            <div className="relative h-56 w-full border-t border-volt/15 bg-[#030a17] sm:h-72 lg:h-80">
              <iframe
                title="P.A. College of Engineering and Technology Google Map"
                src="https://maps.google.com/maps?q=P.A.+College+of+Engineering+and+Technology%2C+Palladam+Road%2C+Puliampatti%2C+Pollachi&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="h-full w-full border-0 opacity-90 transition-opacity hover:opacity-100"
                style={{ filter: "brightness(0.9) contrast(1.25) invert(0.9) hue-rotate(180deg)" }}
                loading="lazy"
                allowFullScreen
              />
              <div className="pointer-events-none absolute bottom-2 left-2 right-2 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-volt/30 bg-[#050d1f]/90 px-3 py-2 backdrop-blur-md sm:bottom-3 sm:left-3 sm:right-3 sm:px-4 sm:py-2.5">
                <span className="flex items-center gap-1.5 font-display text-[0.55rem] tracking-[0.16em] text-white uppercase sm:gap-2 sm:text-[0.62rem] sm:tracking-[0.2em]">
                  <MapPin className="h-3 w-3 text-volt sm:h-3.5 sm:w-3.5" /> PACET · Puliampatti, Pollachi
                </span>
                <a
                  href={SITE.mapDirectionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="pointer-events-auto inline-flex items-center gap-1 rounded-lg border border-volt/50 bg-volt/15 px-2.5 py-1 font-display text-[0.52rem] tracking-[0.12em] text-volt uppercase transition-all hover:bg-volt hover:text-[#04101f] sm:gap-1.5 sm:px-3 sm:text-[0.58rem] sm:tracking-[0.16em]"
                >
                  <Navigation className="h-2.5 w-2.5 sm:h-3 sm:w-3" /> Navigate
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
