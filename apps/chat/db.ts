import { retry } from "@std/async";
import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { eq } from "drizzle-orm";
import pg from "pg";
import { messages } from "./schema.ts";

const { Pool } = pg;

async function connect() {
  const db = drizzle({
    client: new Pool({
      connectionString: Deno.env.get("DATABASE_URL"),
    }),
    schema: { messages },
  });

  await migrate(db, { migrationsFolder: "drizzle" });

  return db;
}

export const db = await retry(connect, {
  minTimeout: 5000,
  maxAttempts: 5,
  multiplier: 2,
});

export type NewMessage = typeof messages.$inferInsert;

export async function insertMessage(message: NewMessage) {
  return await db.insert(messages).values(message).returning();
}

export async function getMessages(room: string) {
  return await db.select().from(messages).where(eq(messages.room, room));
}
