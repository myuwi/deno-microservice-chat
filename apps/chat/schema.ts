import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const messages = pgTable("messages", {
  id: serial().primaryKey().notNull(),
  content: text().notNull(),
  username: text().notNull(),
  room: text().notNull(),
  timestamp: timestamp().notNull(),
});
