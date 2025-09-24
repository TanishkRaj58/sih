import { Temple, ParkingLot } from "@shared/schema";

export const temples: Temple[] = [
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

export const parkingLots: ParkingLot[] = [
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

export const timeSlots = [
  { time: "6:00 AM", status: "available" },
  { time: "8:00 AM", status: "available" },
  { time: "10:00 AM", status: "limited" },
  { time: "12:00 PM", status: "full" },
  { time: "2:00 PM", status: "available" },
  { time: "4:00 PM", status: "available" },
  { time: "6:00 PM", status: "limited" },
  { time: "8:00 PM", status: "full" }
];

// Mock real-time data generators
export function generateRandomWaitTime(): number {
  return Math.floor(Math.random() * 60) + 15; // 15-75 minutes
}

export function generateCrowdStatus(): 'low' | 'medium' | 'high' {
  const rand = Math.random();
  if (rand < 0.3) return 'low';
  if (rand < 0.7) return 'medium';
  return 'high';
}

export function generateWeatherData() {
  const temperatures = [26, 27, 28, 29, 30];
  const conditions = ['Sunny', 'Partly Cloudy', 'Clear', 'Cloudy'];
  
  return {
    current: temperatures[Math.floor(Math.random() * temperatures.length)],
    condition: conditions[Math.floor(Math.random() * conditions.length)],
    forecast: Array.from({ length: 3 }, (_, i) => ({
      day: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : `Day ${i + 1}`,
      high: temperatures[Math.floor(Math.random() * temperatures.length)],
      low: temperatures[Math.floor(Math.random() * temperatures.length)] - 6
    }))
  };
}
