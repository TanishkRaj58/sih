import { type Temple, type Booking, type InsertBooking, type ParkingLot, type AccessibilityRequest, type InsertAccessibilityRequest, type ContactMessage, type InsertContactMessage } from "@shared/schema";
import { randomUUID } from "crypto";
import { generateQRCodeData } from "../client/src/lib/qr-generator";

export interface IStorage {
  // Temple operations
  getTemples(): Promise<Temple[]>;
  getTemple(id: string): Promise<Temple | undefined>;
  
  // Booking operations
  getBookings(): Promise<Booking[]>;
  getBooking(id: string): Promise<Booking | undefined>;
  createBooking(booking: InsertBooking): Promise<Booking>;
  
  // Parking operations
  getParkingLots(): Promise<ParkingLot[]>;
  updateParkingLot(id: string, updates: Partial<ParkingLot>): Promise<ParkingLot | undefined>;
  
  // Accessibility operations
  createAccessibilityRequest(request: InsertAccessibilityRequest): Promise<AccessibilityRequest>;
  getAccessibilityRequests(): Promise<AccessibilityRequest[]>;
  
  // Contact operations
  createContactMessage(message: InsertContactMessage): Promise<ContactMessage>;
  getContactMessages(): Promise<ContactMessage[]>;
}

export class MemStorage implements IStorage {
  private temples: Map<string, Temple>;
  private bookings: Map<string, Booking>;
  private parkingLots: Map<string, ParkingLot>;
  private accessibilityRequests: Map<string, AccessibilityRequest>;
  private contactMessages: Map<string, ContactMessage>;

  constructor() {
    this.temples = new Map();
    this.bookings = new Map();
    this.parkingLots = new Map();
    this.accessibilityRequests = new Map();
    this.contactMessages = new Map();
    
    // Initialize with default data
    this.initializeDefaultData();
  }

  private initializeDefaultData() {
    // Initialize temples
    const temples: Temple[] = [
      {
        id: "somnath",
        name: "Somnath Temple",
        location: "Somnath, Gujarat",
        timings: JSON.stringify({
          morning: "6:00 AM - 12:00 PM",
          evening: "5:00 PM - 9:00 PM",
          aarti: "7:00 PM"
        }),
        specialEvents: JSON.stringify([
          { name: "Maha Aarti", time: "8:00 PM", description: "Special evening prayer ceremony" }
        ])
      },
      {
        id: "dwarka",
        name: "Dwarka Temple",
        location: "Dwarka, Gujarat",
        timings: JSON.stringify({
          morning: "5:30 AM - 12:30 PM",
          evening: "4:30 PM - 9:30 PM",
          aarti: "6:30 PM"
        }),
        specialEvents: JSON.stringify([])
      },
      {
        id: "siddhivinayak",
        name: "Siddhivinayak Temple",
        location: "Mumbai, Maharashtra",
        timings: JSON.stringify({
          morning: "5:00 AM - 11:00 PM",
          evening: "5:00 AM - 11:00 PM",
          aarti: "12:00 PM, 6:00 PM"
        }),
        specialEvents: JSON.stringify([])
      }
    ];

    temples.forEach(temple => this.temples.set(temple.id, temple));

    // Initialize parking lots
    const parkingLots: ParkingLot[] = [
      {
        id: "main-parking-a",
        name: "Main Parking (A)",
        description: "Closest to temple entrance",
        totalSpots: 500,
        availableSpots: 150,
        status: "available"
      },
      {
        id: "east-parking-b",
        name: "East Parking (B)",
        description: "5 min walk to temple",
        totalSpots: 300,
        availableSpots: 45,
        status: "filling"
      },
      {
        id: "west-parking-c",
        name: "West Parking (C)",
        description: "Free shuttle service",
        totalSpots: 200,
        availableSpots: 0,
        status: "full"
      }
    ];

    parkingLots.forEach(lot => this.parkingLots.set(lot.id, lot));
  }

  // Temple operations
  async getTemples(): Promise<Temple[]> {
    return Array.from(this.temples.values());
  }

  async getTemple(id: string): Promise<Temple | undefined> {
    return this.temples.get(id);
  }

  // Booking operations
  async getBookings(): Promise<Booking[]> {
    return Array.from(this.bookings.values());
  }

  async getBooking(id: string): Promise<Booking | undefined> {
    return this.bookings.get(id);
  }

  async createBooking(insertBooking: InsertBooking): Promise<Booking> {
    const id = randomUUID();
    const qrCode = generateQRCodeData({
      id,
      templeId: insertBooking.templeId,
      bookingDate: insertBooking.bookingDate,
      timeSlot: insertBooking.timeSlot,
      contactName: insertBooking.contactName
    });
    
    const booking: Booking = {
      ...insertBooking,
      id,
      qrCode,
      createdAt: new Date()
    };
    
    this.bookings.set(id, booking);
    return booking;
  }

  // Parking operations
  async getParkingLots(): Promise<ParkingLot[]> {
    return Array.from(this.parkingLots.values());
  }

  async updateParkingLot(id: string, updates: Partial<ParkingLot>): Promise<ParkingLot | undefined> {
    const existing = this.parkingLots.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...updates };
    this.parkingLots.set(id, updated);
    return updated;
  }

  // Accessibility operations
  async createAccessibilityRequest(insertRequest: InsertAccessibilityRequest): Promise<AccessibilityRequest> {
    const id = randomUUID();
    const request: AccessibilityRequest = {
      ...insertRequest,
      id,
      wheelchairRental: insertRequest.wheelchairRental ?? false,
      volunteerAssistance: insertRequest.volunteerAssistance ?? false,
      priorityAccess: insertRequest.priorityAccess ?? false,
      transportAssistance: insertRequest.transportAssistance ?? false,
      specialRequirements: insertRequest.specialRequirements ?? null,
      createdAt: new Date()
    };
    
    this.accessibilityRequests.set(id, request);
    return request;
  }

  async getAccessibilityRequests(): Promise<AccessibilityRequest[]> {
    return Array.from(this.accessibilityRequests.values());
  }

  // Contact operations
  async createContactMessage(insertMessage: InsertContactMessage): Promise<ContactMessage> {
    const id = randomUUID();
    const message: ContactMessage = {
      ...insertMessage,
      id,
      createdAt: new Date()
    };
    
    this.contactMessages.set(id, message);
    return message;
  }

  async getContactMessages(): Promise<ContactMessage[]> {
    return Array.from(this.contactMessages.values());
  }
}

export const storage = new MemStorage();
