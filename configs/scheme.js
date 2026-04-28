// import { serial } from "drizzle-orm/mysql-core";
import { boolean, pgTable, varchar, serial } from "drizzle-orm/pg-core";

export const Users = pgTable("users", {
  id: serial("id").primaryKey(),
  name: varchar("name").notNull(),
  email: varchar("email").notNull().unique(),
  image: varchar("imageUrl"),
  subscription: boolean("subscription").default(false),
  created_at: varchar("created_at").notNull().default(new Date().toISOString()),
  updated_at: varchar("updated_at").notNull().default(new Date().toISOString()),
});
