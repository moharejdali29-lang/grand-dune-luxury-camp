import { pgTable, text, timestamp, uuid, varchar } from "drizzle-orm/pg-core";

export const bookingInquiries = pgTable("booking_inquiries", {
  id: uuid("id").defaultRandom().primaryKey(),
  arrival: varchar("arrival", { length: 20 }).notNull(),
  departure: varchar("departure", { length: 20 }).notNull(),
  guests: varchar("guests", { length: 10 }).notNull(),
  room: varchar("room", { length: 120 }).notNull(),
  name: varchar("name", { length: 160 }).notNull(),
  email: varchar("email", { length: 240 }).notNull(),
  phone: varchar("phone", { length: 60 }).notNull(),
  message: text("message"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});
