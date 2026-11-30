import {
  bigint,
  integer,
  pgEnum,
  pgTable,
  primaryKey,
  serial,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

export const modeEnum = pgEnum("mode", [
  "regular",
  "ironman",
  "hardcore",
  "ultimate",
]);

export const players = pgTable("players", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  mode: modeEnum("mode").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const snapshots = pgTable("snapshots", {
  id: serial("id").primaryKey(),
  playerId: integer("player_id")
    .notNull()
    .references(() => players.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const snapshotSkills = pgTable(
  "snapshot_skills",
  {
    snapshotId: integer("snapshot_id")
      .notNull()
      .references(() => snapshots.id, { onDelete: "cascade" }),
    skill: text("skill").notNull(),
    rank: integer("rank").notNull(),
    level: integer("level").notNull(),
    xp: bigint("xp", { mode: "number" }).notNull(),
  },
  (table) => [primaryKey({ columns: [table.snapshotId, table.skill] })],
);
