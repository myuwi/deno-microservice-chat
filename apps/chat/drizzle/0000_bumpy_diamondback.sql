CREATE TABLE IF NOT EXISTS "messages" (
	"id" serial PRIMARY KEY NOT NULL,
	"content" text NOT NULL,
	"username" text NOT NULL,
	"room" text NOT NULL,
	"timestamp" timestamp NOT NULL
);
