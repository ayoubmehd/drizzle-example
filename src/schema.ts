import { serial, timestamp, varchar } from "drizzle-orm/pg-core";
import { pgTable } from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
  id: serial().primaryKey(),
  name: varchar("name"),
  email: varchar("email"),
  password: varchar("password"),
  deletedAt: timestamp("deletedAt"),
});

export const postsTable = pgTable("posts", {
  id: serial().primaryKey(),
  title: varchar("title"),
  content: varchar("content"),
  userId: serial()
    .references(() => usersTable.id)
    .notNull(),
  deletedAt: timestamp("deletedAt"),
});
