import { useCallback, useEffect, useMemo, useState } from "react";
import {
  BadgeIndianRupee,
  Check,
  ClipboardList,
  Download,
  Loader2,
  LockKeyhole,
  LogOut,
  RefreshCw,
  Search,
  ShieldAlert,
  Users,
  X,
  Zap,
} from "lucide-react";
import { ADMIN_EMAIL, clearSession, isAuthenticated } from "@/lib/auth";
import { downloadCSV, getRegistrations, setStatus, type RegStatus, type Registration } from "@/lib/api";
import { navigate } from "@/hooks/useHashRoute";
import { cn } from "@/utils/cn";

const TABS: { id: "All" | RegStatus; label: string }[] = [
  { id: "All", label: "All" },
  { id: "Pending", label: "Pending" },
  { id: "Verified", label: "Verified" },
  { id: "Rejected", label: "Rejected" },
];

const STATUS_STYLE: Record<RegStatus, string> = {
  Pending: "border-amber-300/45 bg-amber-400/12 text-amber-200",
  Verified: "border-emerald-400/45 bg-emerald-400/12 text-emerald-300",
  Rejected: "border-rose-400/45 bg-rose-500/12 text-rose-300",
};

export default function Admin() {
  const [authed, setAuthed] = useState<boolean>(() => isAuthenticated());
  const [rows, setRows] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<"All" | RegStatus>("All");
  const [q, setQ] = useState("");
  const [working, setWorking] = useState<string | null>(null);

  useEffect(() => {
    if (!authed) navigate("login");
  }, [authed]);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/registrations", { credentials: "include" });
      if (res.ok) {
        const data = (await res.json()) as { registrations?: Registration[] } | Registration[];
        const list = Array.isArray(data) ? data : data.registrations;
        if (Array.isArray(list) && list.length) {
          setRows(list);
          setLoading(false);
          return;
        }
      }
    } catch {
      /* offline preview → local store */
    }
    setRows(getRegistrations());
    setLoading(false);
  }, []);

  useEffect(() => {
    if (authed) void load();
  }, [authed, load]);

  const stats = useMemo(() => {
    const verified = rows.filter((r) => r.status === "Verified").length;
    const pending = rows.filter((r) => r.status === "Pending").length;
    const rejected = rows.filter((r) => r.status === "Rejected").length;
    const revenue = rows.filter((r) => r.status !== "Rejected").reduce((s, r) => s + (r.amount || 200), 0);
    return { total: rows.length, verified, pending, rejected, revenue };
  }, [rows]);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return rows.filter((r) => {
      if (tab !== "All" && r.status !== tab) return false;
      if (!needle) return true;
      return [r.full_name, r.email, r.utr, r.reg_code, r.phone, r.college, r.team_name ?? ""]
        .join(" ")
        .toLowerCase()
        .includes(needle);
    });
  }, [rows, q, tab]);

  const act = async (r: Registration, status: RegStatus) => {
    setWorking(r.id);
    await setStatus(r.id, status);
    setRows((prev) => prev.map((x) => (x.id === r.id ? { ...x, status } : x)));
    setTimeout(() => setWorking(null), 260);
  };

  if (!authed) {
    return (
      <div className="relative z-10 grid min-h-screen place-items-center px-4">
        <div className="glass flex items-center gap-3 rounded-xl px-6 py-5 font-display text-sm tracking-[0.2em] text-volt uppercase">
          <Loader2 className="h-4 w-4 animate-spin" /> Redirecting to admin login…
        </div>
      </div>
    );
  }

  return (
    <div className="relative z-10 min-h-screen pb-16">
      {/* header */}
      <header className="sticky top-0 z-30 border-b border-volt/25 bg-[#050d1f]/78 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-7">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-[#8ceeff] via-volt to-[#0066a8] shadow-[0_0_26px_rgba(0,179,255,0.7)]">
              <Zap className="h-6 w-6 text-[#04101f]" fill="currentColor" strokeWidth={2.4} />
            </span>
            <div>
              <p className="font-display text-sm font-black tracking-[0.2em] text-white">
                POWVAZ <span className="text-volt text-glow">2K26</span>
              </p>
              <p className="font-display text-[0.52rem] tracking-[0.3em] text-mist/70 uppercase">
                Registrations Console
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="hidden items-center gap-2 rounded-full border border-volt/25 bg-volt/8 px-3 py-1.5 text-[0.66rem] text-[#bfe4fb] md:inline-flex">
              <LockKeyhole className="h-3.5 w-3.5 text-volt" /> {ADMIN_EMAIL}
            </span>
            <button onClick={() => navigate("home")} className="btn-ghost hidden px-4 py-2 text-[0.6rem] sm:inline-flex">
              View site
            </button>
            <button
              onClick={() => {
                clearSession();
                setAuthed(false);
              }}
              className="btn-volt px-4 py-2 text-[0.62rem]"
            >
              <LogOut className="h-3.5 w-3.5" /> Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-4 pt-9 sm:px-7">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-display text-[0.58rem] tracking-[0.34em] text-volt uppercase">Session active</p>
            <h1 className="mt-2 font-display text-3xl font-black tracking-[0.04em] text-white uppercase sm:text-4xl">
              Registration <span className="text-volt-gradient">Overview</span>
            </h1>
          </div>
          <div className="flex gap-2.5">
            <button onClick={() => void load()} className="btn-ghost px-4 py-2.5 text-[0.6rem]">
              <RefreshCw className={cn("h-3.5 w-3.5", loading && "animate-spin")} /> Sync
            </button>
            <button onClick={() => downloadCSV(filtered)} className="btn-volt px-4 py-2.5 text-[0.62rem]">
              <Download className="h-3.5 w-3.5" /> Export CSV
            </button>
          </div>
        </div>

        {/* stats */}
        <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { k: "Total Registrations", v: String(stats.total), icon: Users, tone: "text-volt" },
            { k: "Verified", v: String(stats.verified), icon: Check, tone: "text-emerald-300" },
            { k: "Pending", v: String(stats.pending), icon: ShieldAlert, tone: "text-amber-300" },
            { k: "Total Revenue", v: `₹${stats.revenue.toLocaleString("en-IN")}`, icon: BadgeIndianRupee, tone: "text-volt" },
          ].map((s) => (
            <div key={s.k} className="glass corner-cut rounded-xl p-5 transition-transform duration-300 hover:-translate-y-1">
              <div className="flex items-start justify-between">
                <p className="font-display text-[0.55rem] tracking-[0.26em] text-mist/75 uppercase">{s.k}</p>
                <s.icon className={cn("h-4.5 w-4.5", s.tone)} />
              </div>
              <p className={cn("mt-3 font-display text-3xl font-black tabular-nums text-white text-glow", s.tone)}>
                {s.v}
              </p>
              <p className="mt-1 text-[0.7rem] text-mist/60">
                {s.k === "Total Revenue" ? `${stats.rejected} rejected entries excluded` : `of ${stats.total} filed`}
              </p>
            </div>
          ))}
        </div>

        {/* controls */}
        <div className="glass mt-6 flex flex-col gap-4 rounded-xl p-4 lg:flex-row lg:items-center lg:justify-between">
          <label className="relative flex-1 lg:max-w-md">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-mist/70" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search name, email, UTR or reg code…"
              className="field pl-10"
            />
          </label>
          <div className="flex flex-wrap gap-2">
            {TABS.map((t) => {
              const count = t.id === "All" ? stats.total : stats[t.id.toLowerCase() as "verified" | "pending" | "rejected"];
              return (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={cn(
                    "rounded-full border px-4 py-2 font-display text-[0.6rem] tracking-[0.18em] uppercase transition-all duration-300",
                    tab === t.id
                      ? "border-volt bg-volt/15 text-white shadow-[0_0_22px_-6px_rgba(0,179,255,0.9)]"
                      : "border-volt/20 text-mist hover:border-volt/55 hover:text-white"
                  )}
                >
                  {t.label} <span className="ml-1 text-volt/80">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* table */}
        <div className="glass mt-5 overflow-hidden rounded-xl">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1180px] border-collapse text-left">
              <thead>
                <tr className="border-b border-volt/25 bg-[#061428]/80">
                  {[
                    "Reg Code",
                    "Participant",
                    "College / Dept",
                    "Events",
                    "Team",
                    "Amount",
                    "UTR / Txn",
                    "Status",
                    "Date",
                    "Action",
                  ].map((h) => (
                    <th
                      key={h}
                      className="px-4 py-3.5 font-display text-[0.55rem] font-bold tracking-[0.24em] text-[#9dc0dd] uppercase"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {loading && (
                  <tr>
                    <td colSpan={10} className="px-4 py-14 text-center">
                      <Loader2 className="mx-auto h-6 w-6 animate-spin text-volt" />
                      <p className="mt-3 font-display text-[0.6rem] tracking-[0.3em] text-mist uppercase">
                        Loading registrations
                      </p>
                    </td>
                  </tr>
                )}

                {!loading &&
                  filtered.map((r) => (
                    <tr
                      key={r.id}
                      className="border-b border-volt/10 align-top transition-colors duration-200 last:border-0 hover:bg-volt/[0.06]"
                    >
                      <td className="px-4 py-4">
                        <span className="rounded-md border border-volt/30 bg-volt/8 px-2 py-1 font-mono text-[0.72rem] font-semibold whitespace-nowrap text-volt">
                          {r.reg_code}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <p className="text-[0.9rem] font-semibold whitespace-nowrap text-white">{r.full_name}</p>
                        <p className="mt-0.5 text-[0.74rem] text-mist/80">{r.email}</p>
                        <p className="text-[0.74rem] text-mist/70">+91 {r.phone}</p>
                      </td>
                      <td className="px-4 py-4">
                        <p className="text-[0.84rem] whitespace-nowrap text-[#d9e9fa]">{r.college}</p>
                        <p className="mt-0.5 font-display text-[0.6rem] tracking-[0.18em] text-mist/70 uppercase">
                          {r.department} · {r.year}
                        </p>
                      </td>
                      <td className="max-w-[220px] px-4 py-4">
                        <div className="flex flex-wrap gap-1.5">
                          {r.events
                            .split(",")
                            .filter(Boolean)
                            .map((ev) => (
                              <span
                                key={ev}
                                className="rounded border border-volt/22 bg-[#061227] px-1.5 py-0.5 text-[0.68rem] text-[#c5ddf2]"
                              >
                                {ev.trim()}
                              </span>
                            ))}
                          {r.include_fun && (
                            <span className="rounded border border-fuchsia-300/35 bg-fuchsia-400/10 px-1.5 py-0.5 text-[0.68rem] text-fuchsia-200">
                              Fun Events
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-4 text-[0.84rem] whitespace-nowrap text-[#d9e9fa]">{r.team_name || "—"}</td>
                      <td className="px-4 py-4 font-display text-[0.86rem] font-bold whitespace-nowrap text-white">
                        ₹{r.amount}
                      </td>
                      <td className="px-4 py-4 font-mono text-[0.76rem] whitespace-nowrap text-[#bcd6ee]">{r.utr}</td>
                      <td className="px-4 py-4">
                        <span
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-display text-[0.55rem] tracking-[0.2em] uppercase",
                            STATUS_STYLE[r.status]
                          )}
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-current" />
                          {r.status}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-[0.76rem] whitespace-nowrap text-mist/80">
                        {new Date(r.created_at).toLocaleDateString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                        <br />
                        <span className="text-mist/55">
                          {new Date(r.created_at).toLocaleTimeString("en-IN", {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => act(r, "Verified")}
                            disabled={working === r.id || r.status === "Verified"}
                            title="Verify payment"
                            className="grid h-8 w-8 place-items-center rounded-md border border-emerald-400/45 text-emerald-300 transition-all hover:bg-emerald-400/18 disabled:opacity-30"
                          >
                            {working === r.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
                          </button>
                          <button
                            onClick={() => act(r, "Rejected")}
                            disabled={working === r.id || r.status === "Rejected"}
                            title="Reject registration"
                            className="grid h-8 w-8 place-items-center rounded-md border border-rose-400/45 text-rose-300 transition-all hover:bg-rose-500/18 disabled:opacity-30"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                {!loading && !filtered.length && (
                  <tr>
                    <td colSpan={10} className="px-4 py-16 text-center">
                      <ClipboardList className="mx-auto h-8 w-8 text-volt/50" />
                      <p className="mt-4 font-display text-[0.68rem] tracking-[0.26em] text-mist uppercase">
                        No registrations match this filter
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-volt/15 bg-[#061428]/60 px-4 py-3 text-[0.72rem] text-mist/75">
            <span>
              Showing <strong className="text-white">{filtered.length}</strong> of {rows.length} records
            </span>
            <span className="inline-flex items-center gap-2">
              <Zap className="h-3.5 w-3.5 text-volt" fill="currentColor" />
              PATCH /api/admin/registrations · PostgreSQL <span className="text-volt">registrations</span> table
            </span>
          </div>
        </div>
      </main>
    </div>
  );
}
