import { Hiscores } from "@/lib";
import { db } from "./index";
import { and, eq, gt, sql, desc, asc } from "drizzle-orm";
import { players, snapshots, snapshotSkills } from "./schema";
import { Mode } from "@/lib/constants";

// "I_am_FeCTa " and "i am fecta" are the same player to Jagex, so store one form.
export const normalizeUsername = (username: string) =>
  username.trim().toLowerCase().replace(/_/g, " ");

export const getGains = async (username: string) => {
  const [player] = await db
    .select()
    .from(players)
    .where(eq(players.username, normalizeUsername(username)));

  if (!player) return null;

  const [newest] = await db
    .select()
    .from(snapshots)
    .where(eq(snapshots.playerId, player.id))
    .orderBy(desc(snapshots.createdAt))
    .limit(1);

  const [oldest] = await db
    .select()
    .from(snapshots)
    .where(
      and(
        eq(snapshots.playerId, player.id),
        gt(snapshots.createdAt, sql`now() - interval '7 days'`),
      ),
    )
    .orderBy(asc(snapshots.createdAt))
    .limit(1);

  return { newest, oldest };
};

export const saveSnapshot = async (
  username: string,
  mode: Mode,
  hiscores: Hiscores,
) => {
  // 1. Insert the player, or update their mode if they already exist ("upsert").
  const [player] = await db
    .insert(players)
    .values({ username: normalizeUsername(username), mode })
    .onConflictDoUpdate({ target: players.username, set: { mode } })
    .returning({ id: players.id });

  // Skip saving if this player already has a snapshot from the last hour,
  // so refreshing the page doesn't create duplicate rows.
  const recentSnapshots = await db
    .select()
    .from(snapshots)
    .where(
      and(
        // Where the snapshot of the player equals the player id
        eq(snapshots.playerId, player.id),
        // Where the snapshot creation date is in the last 1 hour
        gt(snapshots.createdAt, sql`now() - interval '1 hour'`),
      ),
    )
    .limit(1);

  // Return early if there are snapshots currently present in the last hour
  if (recentSnapshots.length > 0) return null;

  // 2. Create the snapshot and get its id back.
  const [snapshot] = await db
    .insert(snapshots)
    .values({ playerId: player.id })
    .returning({ id: snapshots.id });

  // 3. Insert every skill row in one query.
  await db.insert(snapshotSkills).values(
    hiscores.skills.map((skill) => ({
      snapshotId: snapshot.id,
      skill: skill.name,
      rank: skill.rank,
      level: skill.level,
      xp: skill.xp,
    })),
  );

  return snapshot.id;
};
