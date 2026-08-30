import { useEffect, useMemo, useRef, useState } from "react";
import {
  BadgeCheck,
  Check,
  Copy,
  CreditCard,
  Lock,
  Loader2,
  QrCode,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Ticket,
  TriangleAlert,
  UserRound,
} from "lucide-react";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import {
  DEPARTMENTS,
  EVENTS,
  FUN_EVENTS,
  PRIMARY_TECH_EVENTS,
  SECONDARY_TECH_EVENTS,
  SITE,
  YEARS,
} from "@/lib/site";
import { makeRegCode, submitRegistration, type Registration } from "@/lib/api";
import { scrollToId } from "@/hooks/useHashRoute";
import { cn } from "@/utils/cn";

type FormState = {
  fullName: string;
  email: string;
  phone: string;
  college: string;
  department: string;
  year: string;
  teamName: string;
  utr: string;
};

const EMPTY: FormState = {
  fullName: "",
  email: "",
  phone: "",
  college: "",
  department: "",
  year: "",
  teamName: "",
  utr: "",
};

const UPI_LINK = `upi://pay?pa=${SITE.upiId}&pn=${encodeURIComponent(SITE.payee)}&am=${SITE.fee}.00&cu=INR&tn=${encodeURIComponent(
  "POWVAZ 2K26 Registration"
)}`;
const QR_SRC = `https://api.qrserver.com/v1/create-qr-code/?size=260x260&margin=10&errorlevel=M&data=${encodeURIComponent(
  UPI_LINK
)}`;
const GPAY_LINK = `https://ppe.gpay.google.com/lp/r/pay?pa=${SITE.upiId}&pn=${encodeURIComponent(
  SITE.payee
)}&am=${SITE.fee}.00&cu=INR&tn=${encodeURIComponent("POWVAZ 2K26")}`;

function Field({
  label,
  error,
  hint,
  hintClassName,
  required,
  children,
}: {
  label: string;
  error?: string;
  hint?: React.ReactNode;
  hintClassName?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 flex items-center gap-1.5 font-display text-[0.6rem] tracking-[0.26em] text-[#a9c8e4] uppercase">
        {label}
        {required && <span className="text-volt">*</span>}
      </span>
      {children}
      {hint && !error && (
        <span className={cn("mt-1.5 block text-[0.72rem] leading-snug text-mist/70", hintClassName)}>{hint}</span>
      )}
      {error && (
        <span className="mt-1.5 flex items-center gap-1.5 text-[0.74rem] font-medium text-rose-300">
          <TriangleAlert className="h-3.5 w-3.5" />
          {error}
        </span>
      )}
    </label>
  );
}

export default function Register() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [primaryPicked, setPrimaryPicked] = useState<string[]>([]);
  const [secondaryPicked, setSecondaryPicked] = useState<string[]>([]);
  const [funPicked, setFunPicked] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [banner, setBanner] = useState<string | null>(null);
  const [done, setDone] = useState<{ row: Registration; mode: "server" | "local" } | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const [qrFailed, setQrFailed] = useState(false);
  const formTopRef = useRef<HTMLDivElement | null>(null);

  /** Selecting Paper Presentation and/or Project Expo unlocks everything else. */
  const unlocked = primaryPicked.length > 0;

  const set = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((x) => {
      if (!x[k]) return x;
      const rest = { ...x };
      delete rest[k];
      return rest;
    });
  };

  const selectedEvents = useMemo(() => {
    const ids = [
      ...primaryPicked,
      ...(unlocked ? secondaryPicked : []),
      ...(unlocked && funPicked ? [FUN_EVENTS[0].id] : []),
    ];
    return ids.map((id) => EVENTS.find((e) => e.id === id)!).filter(Boolean);
  }, [primaryPicked, secondaryPicked, funPicked, unlocked]);

  const togglePrimaryEvent = (id: string) => {
    setPrimaryPicked((p) => {
      const next = p.includes(id) ? p.filter((x) => x !== id) : [...p, id];
      if (!next.length) {
        setSecondaryPicked([]);
        setFunPicked(false);
      }
      return next;
    });
    setErrors((x) => {
      if (!x.events) return x;
      const rest = { ...x };
      delete rest.events;
      return rest;
    });
  };

  const toggleSecondaryEvent = (id: string) => {
    if (!unlocked) return;
    setSecondaryPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  };

  // pre-select an event when a card in the Events section is clicked
  useEffect(() => {
    const handler = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      const isPrimary = PRIMARY_TECH_EVENTS.some((x) => x.id === id);
      const isSecondary = SECONDARY_TECH_EVENTS.some((x) => x.id === id);
      const isFun = id === FUN_EVENTS[0].id;

      if (isPrimary) {
        setPrimaryPicked((p) => (p.includes(id) ? p : [...p, id]));
      } else if (isSecondary) {
        setPrimaryPicked((p) => (p.length ? p : [PRIMARY_TECH_EVENTS[0].id]));
        setSecondaryPicked((p) => (p.includes(id) ? p : [...p, id]));
      } else if (isFun) {
        setPrimaryPicked((p) => (p.length ? p : [PRIMARY_TECH_EVENTS[0].id]));
        setFunPicked(true);
      }
      setDone(null);
      window.setTimeout(() => {
        const box = document.getElementById("reg-form");
        box?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 120);
    };
    window.addEventListener("powvaz:select-event", handler as EventListener);
    return () => window.removeEventListener("powvaz:select-event", handler as EventListener);
  }, []);

  const copy = async (text: string, tag: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(tag);
    window.setTimeout(() => setCopied((c) => (c === tag ? null : c)), 1800);
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (form.fullName.trim().length < 3) e.fullName = "Please enter your full name as it should appear on the certificate.";
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(form.email.trim())) e.email = "Enter a valid email address.";
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\D/g, ""))) e.phone = "Enter a valid 10-digit mobile number.";
    if (form.college.trim().length < 3) e.college = "College / institution is required.";
    if (!form.department) e.department = "Select your department.";
    if (!form.year) e.year = "Select your year of study.";
    if (!primaryPicked.length) e.events = "Select at least one technical event (Paper Presentation or Project Expo).";
    if (form.utr.trim().length < 8) e.utr = "Enter the UPI transaction / UTR reference (min 8 characters).";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    setBanner(null);
    if (!validate()) {
      setBanner("Some details need a fix before we can lock your slot.");
      formTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    setBusy(true);
    try {
      const payload = {
        full_name: form.fullName.trim(),
        email: form.email.trim().toLowerCase(),
        phone: form.phone.replace(/\D/g, ""),
        college: form.college.trim(),
        department: form.department,
        year: form.year,
        events: selectedEvents.map((x) => x.title).join(","),
        include_fun: unlocked && funPicked,
        team_name: form.teamName.trim() || null,
        amount: SITE.fee,
        utr: form.utr.trim(),
      };
      const res = await submitRegistration(payload);
      setDone(res);
      setForm(EMPTY);
      setPrimaryPicked([]);
      setSecondaryPicked([]);
      setFunPicked(false);
      window.setTimeout(() => document.getElementById("register")?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
    } catch {
      setBanner("Network hiccup — your details were queued locally. Please retry once you are back online.");
    } finally {
      setBusy(false);
    }
  };

  const reset = () => {
    setDone(null);
    setBanner(null);
    setErrors({});
  };

  return (
    <section id="register" className="relative z-10 scroll-mt-24 py-14 sm:py-20 lg:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_45%_at_50%_0%,rgba(0,179,255,0.13),transparent_70%)]"
      />
      <div className="relative mx-auto max-w-[1340px] px-4 sm:px-7">
        <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead
            badge={
              <>
                <span className="text-base leading-none">⚡</span> Secure Your Spot
              </>
            }
            lead="REGISTER"
            accent="NOW"
            sub={`Fill in your details and register for just ₹${SITE.fee} per participant.`}
          />
          <Reveal delay={160}>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-amber-300/40 bg-amber-400/10 px-4 py-2.5 font-display text-[0.62rem] tracking-[0.2em] text-amber-200 uppercase shadow-[0_0_28px_-8px_rgba(251,191,36,0.7)]">
              <span className="text-sm leading-none">📅</span>
              Closes on {SITE.deadlineLabel}
            </span>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <div className="glass corner-cut mt-11 rounded-2xl p-5 sm:p-8 lg:p-10">
            {done ? (
              /* ------------------------------------------------ success */
              <div className="mx-auto max-w-2xl py-6 text-center">
                <span className="mx-auto grid h-20 w-20 place-items-center rounded-full border border-emerald-400/40 bg-emerald-400/10 text-emerald-300 shadow-[0_0_44px_-8px_rgba(52,211,153,0.8)]">
                  <BadgeCheck className="h-10 w-10" />
                </span>
                <h3 className="mt-7 font-display text-2xl font-black tracking-[0.06em] text-white uppercase sm:text-3xl">
                  Registration Received
                </h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-mist">
                  Slot reserved for <strong className="text-white">{done.row.full_name}</strong> —{" "}
                  <span className="text-volt font-semibold">{done.row.events}</span>. Payment verification takes up to 24 hours after your UTR is cross-checked.
                </p>

                <div className="mt-7 rounded-xl border border-volt/40 bg-[#061428]/80 p-5 shadow-[0_0_46px_-18px_rgba(0,179,255,0.9)]">
                  <p className="font-display text-[0.6rem] tracking-[0.36em] text-mist/75 uppercase">
                    Your Registration Code
                  </p>
                  <p className="mt-2 font-display text-[1.7rem] font-black tracking-[0.16em] text-volt text-glow sm:text-3xl">
                    {done.row.reg_code || makeRegCode()}
                  </p>
                  <button
                    onClick={() => copy(done.row.reg_code, "code")}
                    className="btn-ghost mx-auto mt-5 px-5 py-2 text-[0.62rem]"
                  >
                    {copied === "code" ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied === "code" ? "Copied" : "Copy code"}
                  </button>
                </div>

                <div className="mt-6 grid gap-3 text-left sm:grid-cols-3">
                  {[
                    { k: "Amount paid", v: `₹${SITE.fee}` },
                    { k: "UTR / Txn ID", v: done.row.utr },
                    { k: "Status", v: done.row.status },
                  ].map((r) => (
                    <div key={r.k} className="rounded-lg border border-volt/18 bg-[#050f22]/70 px-4 py-3">
                      <p className="font-display text-[0.55rem] tracking-[0.26em] text-mist/70 uppercase">{r.k}</p>
                      <p className="mt-1 truncate text-sm font-semibold text-white">{r.v}</p>
                    </div>
                  ))}
                </div>

                <p className="mt-5 text-[0.78rem] text-mist/70">
                  Show this code at the counting desk on 17 September 2026.{" "}
                  {done.mode === "local"
                    ? "Saved to this device — the college sync server will pick it up when the portal is online."
                    : "Saved to the POWVAZ registrations database."}
                </p>

                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <button onClick={reset} className="btn-volt px-6 py-3 text-[0.72rem]">
                    Register another participant
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToId("events")}
                    className="btn-ghost px-6 py-3 text-[0.68rem]"
                  >
                    Back to events
                  </button>
                </div>
              </div>
            ) : (
              /* ------------------------------------------------ form */
              <form id="reg-form" onSubmit={onSubmit} noValidate className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
                <div ref={formTopRef} className="space-y-5">
                  <div className="flex items-center gap-3 border-b border-volt/15 pb-4">
                    <UserRound className="h-5 w-5 text-volt" />
                    <h3 className="font-display text-sm font-bold tracking-[0.24em] text-white uppercase">
                      Participant Details
                    </h3>
                  </div>

                  <Field label="Full Name" required error={errors.fullName}>
                    <input
                      className={cn("field", errors.fullName && "field-error")}
                      placeholder="e.g. Muthuvel M"
                      value={form.fullName}
                      onChange={set("fullName")}
                      autoComplete="name"
                    />
                  </Field>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Email Address" required error={errors.email}>
                      <input
                        type="email"
                        className={cn("field", errors.email && "field-error")}
                        placeholder="you@gmail.com"
                        value={form.email}
                        onChange={set("email")}
                        autoComplete="email"
                      />
                    </Field>
                    <Field label="Phone Number" required error={errors.phone} hint="10 digits, no +91">
                      <input
                        type="tel"
                        inputMode="numeric"
                        pattern="[0-9]{10}"
                        maxLength={10}
                        className={cn("field", errors.phone && "field-error")}
                        placeholder="98429 86866"
                        value={form.phone}
                        onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value.replace(/\D/g, "").slice(0, 10) }))}
                        autoComplete="tel"
                      />
                    </Field>
                  </div>

                  <Field label="College / Institution" required error={errors.college}>
                    <input
                      className={cn("field", errors.college && "field-error")}
                      placeholder="P.A. College of Engineering & Technology"
                      value={form.college}
                      onChange={set("college")}
                    />
                  </Field>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Department" required error={errors.department}>
                      <select className={cn("field", errors.department && "field-error")} value={form.department} onChange={set("department")}>
                        <option value="">Select department</option>
                        {DEPARTMENTS.map((d) => (
                          <option key={d} value={d}>
                            {d}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Year of Study" required error={errors.year}>
                      <select className={cn("field", errors.year && "field-error")} value={form.year} onChange={set("year")}>
                        <option value="">Select year</option>
                        {YEARS.map((y) => (
                          <option key={y} value={y}>
                            {y}
                          </option>
                        ))}
                      </select>
                    </Field>
                  </div>

                  {/* ---------------- 1. PRIMARY TECHNICAL EVENTS (REQUIRED) ---------------- */}
                  <div className="pt-2">
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <h3 className="font-display text-sm font-bold tracking-[0.24em] text-white uppercase flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-volt shadow-[0_0_10px_2px_rgba(0,179,255,0.9)]" />
                        Technical Events <span className="text-volt">*</span>
                      </h3>
                      <span className="font-display text-[0.58rem] tracking-[0.2em] text-volt uppercase font-semibold">
                        Select single or both
                      </span>
                    </div>

                    <div className="mb-3 flex items-start gap-2 rounded-lg border border-amber-400/35 bg-amber-400/10 px-3.5 py-2.5 text-[0.74rem] font-semibold text-amber-200">
                      <span className="text-base leading-none">📜</span>
                      <span>* Only participants registered for Paper Presentation or Project Expo get participant certificates</span>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {PRIMARY_TECH_EVENTS.map((ev) => {
                        const on = primaryPicked.includes(ev.id);
                        return (
                          <button
                            type="button"
                            key={ev.id}
                            onClick={() => togglePrimaryEvent(ev.id)}
                            aria-pressed={on}
                            className={cn(
                              "group flex items-start gap-3 rounded-xl border p-4 text-left transition-all duration-300",
                              on
                                ? "border-volt bg-volt/12 shadow-[0_0_30px_-10px_rgba(0,179,255,0.9)]"
                                : "border-volt/20 bg-[#050f22]/60 hover:border-volt/55 hover:bg-volt/6"
                            )}
                          >
                            <span
                              className={cn(
                                "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-[5px] border transition-all",
                                on ? "border-volt bg-volt text-[#04101f]" : "border-mist/40 text-transparent"
                              )}
                            >
                              <Check className="h-3.5 w-3.5" strokeWidth={3.2} />
                            </span>
                            <span>
                              <span className={cn("block font-display text-[0.8rem] font-bold tracking-[0.08em] uppercase", on ? "text-white" : "text-[#cfe3f7]")}>
                                {ev.title}
                              </span>
                              <span className="mt-1 block text-[0.78rem] leading-snug text-mist/80">{ev.subtitle}</span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    {errors.events && (
                      <p className="mt-2.5 flex items-center gap-1.5 text-[0.78rem] font-medium text-rose-300">
                        <TriangleAlert className="h-3.5 w-3.5" /> {errors.events}
                      </p>
                    )}
                  </div>

                  {/* ---------------- 2. SECONDARY TECHNICAL EVENTS (UNLOCKED BY PRIMARY) ---------------- */}
                  <div
                    className={cn(
                      "rounded-xl border p-4 transition-all duration-500",
                      unlocked
                        ? "border-volt/40 bg-volt/[0.06]"
                        : "border-white/8 bg-white/[0.015] opacity-60"
                    )}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-display text-[0.7rem] tracking-[0.24em] uppercase flex items-center gap-2 text-white">
                        <Sparkles className="h-4 w-4 text-volt" /> More Technical Events
                      </span>
                      {!unlocked ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/40 px-2.5 py-1 font-display text-[0.55rem] tracking-[0.22em] text-mist/70 uppercase">
                          <Lock className="h-3 w-3" /> Locked
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-2.5 py-1 font-display text-[0.55rem] tracking-[0.22em] text-emerald-300 uppercase">
                          <Check className="h-3 w-3" /> Unlocked
                        </span>
                      )}
                    </div>

                    <p className="mt-2 text-[0.78rem] leading-relaxed text-mist">
                      {!unlocked
                        ? "🔒 Locked — Select Paper Presentation or Project Expo above to unlock Technical Quiz and Circuit Debugging."
                        : "🎉 Unlocked! Select single or both extra technical events below."}
                    </p>

                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      {SECONDARY_TECH_EVENTS.map((ev) => {
                        const on = unlocked && secondaryPicked.includes(ev.id);
                        return (
                          <button
                            type="button"
                            key={ev.id}
                            disabled={!unlocked}
                            onClick={() => toggleSecondaryEvent(ev.id)}
                            aria-pressed={on}
                            className={cn(
                              "group flex items-start gap-3 rounded-xl border p-3.5 text-left transition-all duration-300 disabled:cursor-not-allowed",
                              !unlocked
                                ? "border-white/10 bg-white/[0.02] opacity-50"
                                : on
                                ? "border-volt bg-volt/12 shadow-[0_0_24px_-8px_rgba(0,179,255,0.8)]"
                                : "border-volt/20 bg-[#050f22]/60 hover:border-volt/55 hover:bg-volt/6"
                            )}
                          >
                            <span
                              className={cn(
                                "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-[5px] border transition-all",
                                !unlocked
                                  ? "border-white/20 text-transparent"
                                  : on
                                  ? "border-volt bg-volt text-[#04101f]"
                                  : "border-mist/40 text-transparent"
                              )}
                            >
                              <Check className="h-3.5 w-3.5" strokeWidth={3.2} />
                            </span>
                            <span>
                              <span
                                className={cn(
                                  "block font-display text-[0.78rem] font-bold tracking-[0.08em] uppercase",
                                  on ? "text-white" : "text-[#cfe3f7]"
                                )}
                              >
                                {ev.title}
                              </span>
                              <span className="mt-0.5 block text-[0.74rem] leading-snug text-mist/80">
                                {ev.subtitle}
                              </span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* ---------------- 3. NON-TECHNICAL: FUN EVENTS (UNLOCKED BY PRIMARY) ---------------- */}
                  <div
                    className={cn(
                      "rounded-xl border p-4 transition-all duration-500",
                      unlocked
                        ? "border-amber-400/45 bg-amber-400/[0.08]"
                        : "border-white/8 bg-white/[0.015] opacity-60"
                    )}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-display text-[0.7rem] tracking-[0.24em] uppercase flex items-center gap-2 text-white">
                        <span>🎮</span> Non-Technical: Fun Events
                      </span>
                      {!unlocked ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-black/40 px-2.5 py-1 font-display text-[0.55rem] tracking-[0.22em] text-amber-300/80 uppercase">
                          <Lock className="h-3 w-3" /> Locked
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-2.5 py-1 font-display text-[0.55rem] tracking-[0.22em] text-emerald-300 uppercase">
                          <Check className="h-3 w-3" /> Unlocked
                        </span>
                      )}
                    </div>

                    <p className="mt-2 text-[0.78rem] leading-relaxed text-mist">
                      {!unlocked
                        ? "🔒 Locked — Select Paper Presentation or Project Expo above to unlock Fun Events."
                        : "🎉 Unlocked! Opt in to Fun Events below as an optional add-on."}
                    </p>

                    <div className="mt-3 flex items-start gap-2 rounded-lg border border-emerald-400/35 bg-emerald-400/10 px-3.5 py-2.5 text-[0.74rem] font-semibold text-emerald-200">
                      <span className="text-base leading-none">🏅</span>
                      <span>* Only the winners will receive certificates for the non-technical events.</span>
                    </div>

                    <button
                      type="button"
                      disabled={!unlocked}
                      onClick={() => setFunPicked((v) => !v)}
                      aria-pressed={unlocked && funPicked}
                      className={cn(
                        "mt-4 flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition-all duration-300 disabled:cursor-not-allowed",
                        !unlocked
                          ? "border-white/10 bg-white/[0.02] opacity-50"
                          : funPicked
                          ? "border-amber-400 bg-amber-400/15 shadow-[0_0_24px_-8px_rgba(251,191,36,0.8)]"
                          : "border-amber-400/25 bg-[#050f22]/60 hover:border-amber-400/60 hover:bg-amber-400/8"
                      )}
                    >
                      <span
                        className={cn(
                          "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-[5px] border transition-all",
                          !unlocked
                            ? "border-white/20 text-transparent"
                            : funPicked
                            ? "border-amber-400 bg-amber-400 text-[#04101f]"
                            : "border-amber-300/40 text-transparent"
                        )}
                      >
                        <Check className="h-3.5 w-3.5" strokeWidth={3.2} />
                      </span>
                      <span>
                        <span
                          className={cn(
                            "block font-display text-[0.78rem] font-bold tracking-[0.08em] uppercase",
                            unlocked && funPicked ? "text-white" : "text-[#cfe3f7]"
                          )}
                        >
                          {FUN_EVENTS[0].title}
                        </span>
                        <span className="mt-0.5 block text-[0.74rem] leading-snug text-mist/80">
                          {FUN_EVENTS[0].subtitle}
                        </span>
                      </span>
                    </button>
                  </div>
                </div>

                {/* ------------------------------- right: payment column */}
                <div className="space-y-5 lg:border-l lg:border-volt/12 lg:pl-10">
                  <div className="flex items-center justify-center gap-2 rounded-lg border border-rose-500/45 bg-rose-500/15 px-3.5 py-2.5 text-center font-display text-[0.72rem] font-bold tracking-[0.16em] text-rose-300 uppercase shadow-[0_0_20px_rgba(244,63,94,0.25)]">
                    <TriangleAlert className="h-4 w-4 shrink-0 text-rose-400" />
                    * No on-spot registration will be taken
                  </div>

                  <div className="flex items-center gap-3 border-b border-volt/15 pb-4">
                    <CreditCard className="h-5 w-5 text-volt" />
                    <h3 className="font-display text-sm font-bold tracking-[0.24em] text-white uppercase">
                      Payment
                    </h3>
                  </div>

                  <div className="rounded-xl border border-volt/45 bg-volt/[0.08] p-4">
                    <p className="font-display text-sm font-bold tracking-[0.06em] text-white">
                      Each individual should pay <span className="text-volt text-glow">₹{SITE.fee} rupees</span>
                    </p>
                    <p className="mt-1.5 text-[0.8rem] leading-relaxed text-mist">
                      Pay individually even if you are participating as a team.
                    </p>
                  </div>

                  <Field
                    label="Team Name"
                    hint="Provide your team name if you are with your friends so we connect you together."
                    hintClassName="text-[#f4e79b] font-medium"
                  >
                    <input
                      className="field"
                      placeholder="e.g. Volt Vanguard"
                      value={form.teamName}
                      onChange={set("teamName")}
                    />
                  </Field>

                  <div className="rounded-xl border border-volt/25 bg-[#050f22]/80 p-5">
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-display text-[0.66rem] tracking-[0.22em] text-white uppercase">
                        Pay ₹{SITE.fee} via GPay / PhonePe / Paytm
                      </p>
                      <span className="rounded-lg border border-volt/40 bg-volt/10 px-3 py-1.5 font-display text-lg font-black text-volt text-glow">
                        ₹{SITE.fee}
                      </span>
                    </div>

                    <div className="mt-5 grid gap-5 sm:grid-cols-[auto_1fr] sm:items-center">
                      <div className="relative mx-auto w-fit rounded-xl border border-volt/40 bg-white p-2.5 shadow-[0_0_38px_-10px_rgba(0,179,255,0.85)]">
                        {qrFailed ? (
                          <div className="grid h-[200px] w-[200px] place-items-center bg-[#0a1424] px-4 text-center">
                            <p className="text-[0.75rem] leading-relaxed text-mist">
                              <QrCode className="mx-auto mb-2 h-7 w-7 text-volt" />
                              QR blocked by your network — pay to the UPI ID below instead.
                            </p>
                          </div>
                        ) : (
                          <img
                            src={QR_SRC}
                            alt={`POWVAZ 2K26 registration UPI QR code — pay ₹${SITE.fee}`}
                            width={210}
                            height={210}
                            loading="lazy"
                            onError={() => setQrFailed(true)}
                            className="h-[210px] w-[210px] rounded-md"
                          />
                        )}
                      </div>

                      <div className="space-y-3">
                        <div className="rounded-lg border border-volt/22 bg-[#061227]/80 p-3">
                          <p className="font-display text-[0.55rem] tracking-[0.26em] text-mist/70 uppercase">
                            UPI ID
                          </p>
                          <div className="mt-1.5 flex items-center justify-between gap-2">
                            <p className="font-mono text-[0.86rem] font-semibold break-all text-white">{SITE.upiId}</p>
                            <button
                              type="button"
                              onClick={() => copy(SITE.upiId, "upi")}
                              className="grid h-8 w-8 shrink-0 place-items-center rounded-md border border-volt/40 text-volt transition-colors hover:bg-volt/15"
                              aria-label="Copy UPI ID"
                            >
                              {copied === "upi" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                            </button>
                          </div>
                          <p className="mt-2 font-display text-[0.58rem] tracking-[0.2em] text-mist/70 uppercase">
                            Payee · {SITE.payee}
                          </p>
                        </div>

                        <a
                          href={GPAY_LINK}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-ghost w-full px-4 py-2.5 text-[0.62rem]"
                        >
                          <Smartphone className="h-4 w-4" />
                          Open GPay / UPI app
                        </a>
                        <p className="text-[0.72rem] leading-relaxed text-mist/70">
                          Scan, pay ₹{SITE.fee}, then paste the UTR below. Screenshot the receipt for the counting
                          desk.
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 border-t border-volt/15 pt-5">
                      <Field label="UPI Transaction / UTR ID" required error={errors.utr} hint="12-digit UTR reference from your payment app receipt.">
                        <input
                          className={cn("field font-mono tracking-wide", errors.utr && "field-error")}
                          placeholder="e.g. 442618903412"
                          value={form.utr}
                          onChange={set("utr")}
                        />
                      </Field>
                    </div>
                  </div>

                  {banner && (
                    <p className="flex items-start gap-2 rounded-lg border border-rose-400/40 bg-rose-500/10 px-4 py-3 text-[0.82rem] text-rose-200">
                      <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" />
                      {banner}
                    </p>
                  )}

                  <button type="submit" disabled={busy} className="btn-volt w-full px-6 py-4 text-[0.8rem] disabled:opacity-80">
                    {busy ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" /> Submitting…
                      </>
                    ) : (
                      <>
                        <Ticket className="h-4 w-4" /> Submit Registration <span aria-hidden>→</span>
                      </>
                    )}
                  </button>

                  <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-volt/12 pt-4 text-[0.72rem] text-mist">
                    {[
                      { icon: ShieldCheck, t: "Secure" },
                      { icon: BadgeCheck, t: "Tech Event Certificates" },
                      { icon: Lock, t: "Live Countdown Active" },
                    ].map((b) => (
                      <span key={b.t} className="inline-flex items-center gap-1.5">
                        <b.icon className="h-3.5 w-3.5 text-emerald-300" />
                        <span className="text-emerald-300">✓</span> {b.t}
                      </span>
                    ))}
                  </div>
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
