CREATE TYPE "public"."mode" AS ENUM('regular', 'ironman', 'hardcore', 'ultimate');--> statement-breakpoint
CREATE TABLE "players" (
	"id" serial PRIMARY KEY NOT NULL,
	"username" text NOT NULL,
	"mode" "mode" NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "players_username_unique" UNIQUE("username")
);
--> statement-breakpoint
CREATE TABLE "snapshot_skills" (
	"snapshot_id" integer NOT NULL,
	"skill" text NOT NULL,
	"rank" integer NOT NULL,
	"level" integer NOT NULL,
	"xp" bigint NOT NULL,
	CONSTRAINT "snapshot_skills_snapshot_id_skill_pk" PRIMARY KEY("snapshot_id","skill")
);
--> statement-breakpoint
CREATE TABLE "snapshots" (
	"id" serial PRIMARY KEY NOT NULL,
	"player_id" integer NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "snapshot_skills" ADD CONSTRAINT "snapshot_skills_snapshot_id_snapshots_id_fk" FOREIGN KEY ("snapshot_id") REFERENCES "public"."snapshots"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "snapshots" ADD CONSTRAINT "snapshots_player_id_players_id_fk" FOREIGN KEY ("player_id") REFERENCES "public"."players"("id") ON DELETE cascade ON UPDATE no action;