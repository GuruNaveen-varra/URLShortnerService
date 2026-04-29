import {
  pgTable,
  serial,
  varchar,
  text,
  timestamp,
  integer,
  index,
} from "drizzle-orm/pg-core";

/* =======================
   USERS TABLE
======================= */
export const customersTable = pgTable("customers", {
  id: serial("id").primaryKey(),

  username: varchar("username", { length: 50 }).notNull().unique(),

  emailId: varchar("email_id", { length: 250 }).notNull().unique(),

  password: text("password").notNull(),

  phoneNumber: varchar("phone_number", { length: 15 }).notNull(),

  createdTime: timestamp("created_time").defaultNow().notNull(),
});

/* =======================
   URLS TABLE
======================= */
export const urls = pgTable(
  "urls",
  {
    id: serial("id").primaryKey(),

    originalUrl: text("original_url").notNull(),

    shortCode: varchar("short_code", { length: 10 }).notNull().unique(),

    userId: integer("user_id")
      .notNull()
      .references(() => customersTable.id, {
        onDelete: "cascade",
      }),

    clicks: integer("clicks").default(0).notNull(),

    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => {
    return {
      shortCodeIndex: index("short_code_idx").on(table.shortCode),
      userIndex: index("user_id_idx").on(table.userId),
    };
  },
);
