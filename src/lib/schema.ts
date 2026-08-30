/**
 * Drizzle ORM schema — PostgreSQL.
 * Used by the Next.js API routes (/api/register, /api/admin/registrations)
 * that back the form and dashboard.
 *
 *   pnpm drizzle-kit generate && pnpm db:migrate
 */
export const schemaDefinition = `
import { pgTable, text, serial, boolean, integer, timestamp } from "drizzle-orm/pg-core";

export const registrations = pgTable("registrations", {
  id:         serial("id").primaryKey(),
  regCode:    text("reg_code").notNull().unique(),
  fullName:   text("full_name").notNull(),
  email:      text("email").notNull(),
  phone:      text("phone").notNull(),
  college:    text("college").notNull(),
  department: text("department").notNull(),
  year:       text("year").notNull(),
  events:     text("events").notNull(),          // comma separated event titles
  includeFun: boolean("include_fun").notNull().default(false),
  teamName:   text("team_name"),
  amount:     integer("amount").notNull().default(200),
  utr:        text("utr").notNull(),
  status:     text("status").notNull().default("Pending"), // Pending | Verified | Rejected
  createdAt:  timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
`;

export const SQL = `
CREATE TABLE IF NOT EXISTS registrations (
  id          SERIAL PRIMARY KEY,
  reg_code    TEXT UNIQUE NOT NULL,
  full_name   TEXT NOT NULL,
  email       TEXT NOT NULL,
  phone       TEXT NOT NULL,
  college     TEXT NOT NULL,
  department  TEXT NOT NULL,
  year        TEXT NOT NULL,
  events      TEXT NOT NULL,
  include_fun BOOLEAN NOT NULL DEFAULT FALSE,
  team_name   TEXT,
  amount      INTEGER NOT NULL DEFAULT 200,
  utr         TEXT NOT NULL,
  status      TEXT NOT NULL DEFAULT 'Pending',
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS registrations_status_idx ON registrations (status);
CREATE INDEX IF NOT EXISTS registrations_utr_idx   ON registrations (utr);
`;
