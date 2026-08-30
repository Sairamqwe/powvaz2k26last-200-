

/**
 * Client data layer for POWVAZ 2K26.
 *
 * In production these calls hit the Next.js route handlers backed by the
 * PostgreSQL `registrations` table (see src/lib/schema.ts for the Drizzle
 * definition). When the API is unreachable — e.g. the static single-file
 * preview build — the same payload is persisted to localStorage so the whole
 * flow (register → appear in admin → verify/reject → export CSV) still works.
 */

export type RegStatus = "Pending" | "Verified" | "Rejected";

export type Registration = {
  id: string;
  reg_code: string;
  full_name: string;
  email: string;
  phone: string;
  college: string;
  department: string;
  year: string;
  events: string; // comma separated event titles
  include_fun: boolean;
  team_name: string | null;
  amount: number;
  utr: string;
  status: RegStatus;
  created_at: string;
  demo?: boolean;
};

export type NewRegistration = Omit<Registration, "id" | "reg_code" | "status" | "created_at">;

const LS_KEY = "powvaz_registrations_v2";

const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function makeRegCode(): string {
  let body = "";
  for (let i = 0; i < 6; i++) body += CODE_ALPHABET[Math.floor(Math.random() * CODE_ALPHABET.length)];
  return `POWVAZ-${body}`;
}

/* ------------------------------------------------------------------ storage */

// Clear old keys to ensure history is completely reset
try {
  localStorage.removeItem("powvaz_registrations_v1");
} catch {
  /* ignore */
}

function readLocal(): Registration[] {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Registration[]) : [];
  } catch {
    return [];
  }
}

function writeLocal(rows: Registration[]) {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(rows));
  } catch {
    /* quota / privacy mode — non fatal */
  }
}

export function clearAllRegistrations(): void {
  try {
    localStorage.removeItem(LS_KEY);
    localStorage.removeItem("powvaz_registrations_v1");
  } catch {
    /* ignore */
  }
}

/* ------------------------------------------------------------------ network */

async function postJSON<T>(url: string, init: RequestInit): Promise<T | null> {
  if (typeof window !== "undefined" && window.location.protocol === "file:") return null;
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 4500);
    const res = await fetch(url, {
      ...init,
      signal: ctrl.signal,
      headers: { "content-type": "application/json", ...(init.headers || {}) },
    });
    clearTimeout(t);
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

/* ------------------------------------------------------------------- public */

export async function submitRegistration(
  input: NewRegistration
): Promise<{ row: Registration; mode: "server" | "local" }> {
  const server = await postJSON<{ ok: boolean; registration: Registration }>("/api/register", {
    method: "POST",
    body: JSON.stringify(input),
  });

  if (server?.ok && server.registration) {
    return { row: server.registration, mode: "server" };
  }

  const rows = readLocal();
  const row: Registration = {
    ...input,
    id: `local-${Date.now().toString(36)}`,
    reg_code: makeRegCode(),
    status: "Pending",
    created_at: new Date().toISOString(),
  };
  writeLocal([row, ...rows]);
  return { row, mode: "local" };
}

export function getRegistrations(): Registration[] {
  return readLocal().sort((a: Registration, b: Registration) => +new Date(b.created_at) - +new Date(a.created_at));
}

export async function setStatus(id: string, status: RegStatus): Promise<void> {
  await postJSON("/api/admin/registrations", {
    method: "PATCH",
    body: JSON.stringify({ id, status }),
  });
  const rows = readLocal().map((r) => (r.id === id ? { ...r, status } : r));
  writeLocal(rows);
}

export function toCSV(rows: Registration[]): string {
  const head = [
    "reg_code",
    "full_name",
    "email",
    "phone",
    "college",
    "department",
    "year",
    "events",
    "include_fun",
    "team_name",
    "amount",
    "utr",
    "status",
    "created_at",
  ];
  const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  return [head.join(","), ...rows.map((r) => head.map((k) => esc((r as never as Record<string, unknown>)[k])).join(","))].join("\n");
}

export function downloadCSV(rows: Registration[]) {
  const blob = new Blob([toCSV(rows)], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `powvaz-2k26-registrations-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
