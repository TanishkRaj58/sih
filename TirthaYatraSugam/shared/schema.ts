import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const temples = pgTable("temples", {
  id: varchar("id").primaryKey(),
  name: text("name").notNull(),
  location: text("location").notNull(),
  timings: text("timings").notNull(), // JSON string
  specialEvents: text("special_events"), // JSON string
});

export const bookings = pgTable("bookings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  templeId: varchar("temple_id").notNull().references(() => temples.id),
  devoteeCount: integer("devotee_count").notNull(),
  contactName: text("contact_name").notNull(),
  contactPhone: text("contact_phone").notNull(),
  bookingDate: text("booking_date").notNull(),
  timeSlot: text("time_slot").notNull(),
  qrCode: text("qr_code").notNull(),
  createdAt: timestamp("created_at").default(sql`now()`),
});

export const parkingLots = pgTable("parking_lots", {
  id: varchar("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  totalSpots: integer("total_spots").notNull(),
  availableSpots: integer("available_spots").notNull(),
  status: text("status").notNull(), // available, filling, full
});

export const accessibilityRequests = pgTable("accessibility_requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  contactName: text("contact_name").notNull(),
  contactPhone: text("contact_phone").notNull(),
  visitDate: text("visit_date").notNull(),
  wheelchairRental: boolean("wheelchair_rental").default(false),
  volunteerAssistance: boolean("volunteer_assistance").default(false),
  priorityAccess: boolean("priority_access").default(false),
  transportAssistance: boolean("transport_assistance").default(false),
  specialRequirements: text("special_requirements"),
  createdAt: timestamp("created_at").default(sql`now()`),
});

export const contactMessages = pgTable("contact_messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  category: text("category").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").default(sql`now()`),
});

// Insert schemas
export const insertBookingSchema = createInsertSchema(bookings).omit({
  id: true,
  createdAt: true,
  qrCode: true,
});

export const insertAccessibilityRequestSchema = createInsertSchema(accessibilityRequests).omit({
  id: true,
  createdAt: true,
});

export const insertContactMessageSchema = createInsertSchema(contactMessages).omit({
  id: true,
  createdAt: true,
});

// Types
export type Temple = typeof temples.$inferSelect;
export type Booking = typeof bookings.$inferSelect;
export type InsertBooking = z.infer<typeof insertBookingSchema>;
export type ParkingLot = typeof parkingLots.$inferSelect;
export type AccessibilityRequest = typeof accessibilityRequests.$inferSelect;
export type InsertAccessibilityRequest = z.infer<typeof insertAccessibilityRequestSchema>;
export type ContactMessage = typeof contactMessages.$inferSelect;
export type InsertContactMessage = z.infer<typeof insertContactMessageSchema>;
