import type { Express } from "express";
import { createServer, type Server } from "http";
import { z } from "zod";
import { storage } from "./storage";
import { insertBookingSchema, insertAccessibilityRequestSchema, insertContactMessageSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Temple routes
  app.get("/api/temples", async (req, res) => {
    try {
      const temples = await storage.getTemples();
      res.json(temples);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch temples" });
    }
  });

  app.get("/api/temples/:id", async (req, res) => {
    try {
      const temple = await storage.getTemple(req.params.id);
      if (!temple) {
        return res.status(404).json({ message: "Temple not found" });
      }
      res.json(temple);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch temple" });
    }
  });

  // Booking routes
  app.post("/api/bookings", async (req, res) => {
    try {
      const validatedData = insertBookingSchema.parse(req.body);
      const booking = await storage.createBooking(validatedData);
      res.status(201).json(booking);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid booking data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create booking" });
    }
  });

  app.get("/api/bookings", async (req, res) => {
    try {
      const bookings = await storage.getBookings();
      res.json(bookings);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch bookings" });
    }
  });

  app.get("/api/bookings/:id", async (req, res) => {
    try {
      const booking = await storage.getBooking(req.params.id);
      if (!booking) {
        return res.status(404).json({ message: "Booking not found" });
      }
      res.json(booking);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch booking" });
    }
  });

  // Parking routes
  app.get("/api/parking-lots", async (req, res) => {
    try {
      const parkingLots = await storage.getParkingLots();
      res.json(parkingLots);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch parking lots" });
    }
  });

  // Accessibility request routes
  app.post("/api/accessibility-requests", async (req, res) => {
    try {
      const validatedData = insertAccessibilityRequestSchema.parse(req.body);
      const request = await storage.createAccessibilityRequest(validatedData);
      res.status(201).json(request);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid accessibility request data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create accessibility request" });
    }
  });

  app.get("/api/accessibility-requests", async (req, res) => {
    try {
      const requests = await storage.getAccessibilityRequests();
      res.json(requests);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch accessibility requests" });
    }
  });

  // Contact message routes
  app.post("/api/contact-messages", async (req, res) => {
    try {
      const validatedData = insertContactMessageSchema.parse(req.body);
      const message = await storage.createContactMessage(validatedData);
      res.status(201).json(message);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid contact message data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create contact message" });
    }
  });

  app.get("/api/contact-messages", async (req, res) => {
    try {
      const messages = await storage.getContactMessages();
      res.json(messages);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch contact messages" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
