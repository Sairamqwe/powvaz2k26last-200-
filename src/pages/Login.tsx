import { useState } from "react";
import { ArrowLeft, Eye, EyeOff, KeyRound, Loader2, Lock, ShieldCheck, Zap } from "lucide-react";
import { ADMIN_EMAIL, issueSession, verifyCredentials } from "@/lib/auth";
import { navigate } from "@/hooks/useHashRoute";
import { cn } from "@/utils/cn";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!email.trim() || !password) {
      setError("Enter both the admin email and password.");
      return;
    }
    setBusy(true);
    const ok = await verifyCredentials(email, password);
    setBusy(false);
    if (!ok) {
      setError("Invalid credentials. Access denied for this session.");
      return;
    }
    issueSession();
    navigate("admin");
  };

  return (
    <div className="relative z-10 grid min-h-screen place-items-center px-4 py-16">
      <div className="w-full max-w-md">
        <div className="glass corner-cut rounded-2xl p-7 shadow-[0_0_0_1px_rgba(0,179,255,0.28),0_40px_120px_-40px_rgba(0,179,255,0.8)] sm:p-9">
          <div className="flex items-center gap-4">
            <span className="grid h-14 w-14 place-items-center rounded-xl bg-gradient-to-br from-[#8ceeff] via-volt to-[#0066a8] shadow-[0_0_34px_rgba(0,179,255,0.8)]">
              <ShieldCheck className="h-7 w-7 text-[#04101f]" strokeWidth={2.2} />
            </span>
            <div>
              <p className="font-display text-[0.58rem] tracking-[0.34em] text-mist/75 uppercase flex items-center gap-2">
                <Zap className="h-3 w-3 text-volt" fill="currentColor" /> POWVAZ 2K26
              </p>
              <h1 className="mt-1 font-display text-2xl font-black tracking-[0.1em] text-white uppercase">
                Admin Login
              </h1>
            </div>
          </div>

          <p className="mt-5 text-[0.88rem] leading-relaxed text-mist">
            Restricted console for the EEE association committee — registrations, payment verification and CSV exports.
          </p>

          <form onSubmit={submit} className="mt-7 space-y-4" noValidate>
            <label className="block">
              <span className="mb-2 flex items-center gap-2 font-display text-[0.6rem] tracking-[0.26em] text-[#a9c8e4] uppercase">
                <KeyRound className="h-3.5 w-3.5 text-volt" /> Email ID
              </span>
              <input
                type="email"
                autoComplete="username"
                className="field"
                placeholder="admin@powvaz.in"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError(null);
                }}
              />
            </label>

            <label className="block">
              <span className="mb-2 flex items-center gap-2 font-display text-[0.6rem] tracking-[0.26em] text-[#a9c8e4] uppercase">
                <Lock className="h-3.5 w-3.5 text-volt" /> Password
              </span>
              <span className="relative block">
                <input
                  type={show ? "text" : "password"}
                  autoComplete="current-password"
                  className="field pr-12"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError(null);
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShow((v) => !v)}
                  aria-label={show ? "Hide password" : "Show password"}
                  className="absolute top-1/2 right-3 -translate-y-1/2 rounded-md p-1.5 text-mist transition-colors hover:text-volt"
                >
                  {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </span>
            </label>

            <div
              className={cn(
                "overflow-hidden rounded-lg border transition-all duration-300",
                error ? "max-h-24 border-rose-400/45 bg-rose-500/10 px-4 py-3" : "max-h-0 border-transparent"
              )}
            >
              <p className="text-[0.8rem] font-medium text-rose-200">{error}</p>
            </div>

            <button type="submit" disabled={busy} className="btn-volt w-full px-6 py-3.5 text-[0.76rem]">
              {busy ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Verifying…
                </>
              ) : (
                <>Enter Console →</>
              )}
            </button>
          </form>

          <button
            onClick={() => {
              setEmail(ADMIN_EMAIL);
              setPassword("EEE@2026");
              setError(null);
            }}
            className="mt-5 w-full rounded-lg border border-dashed border-volt/30 bg-volt/[0.05] px-4 py-3 text-left text-[0.72rem] leading-relaxed text-mist/85 transition-colors hover:border-volt/60 hover:text-white"
          >
            <span className="font-display text-[0.55rem] tracking-[0.26em] text-volt uppercase">Committee test key</span>
            <br />
            {ADMIN_EMAIL} · EEE@2026 — tap to autofill
          </button>
        </div>

        <button
          onClick={() => navigate("home")}
          className="mx-auto mt-6 flex items-center gap-2 font-display text-[0.6rem] tracking-[0.24em] text-mist/70 uppercase transition-colors hover:text-volt"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to public site
        </button>
      </div>
    </div>
  );
}
