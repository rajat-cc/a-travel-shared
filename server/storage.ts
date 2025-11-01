import { 
  type User, 
  type InsertUser, 
  type TripIntent, 
  type TripRecommendation,
  type WeatherData,
  type LocationData,
  type FlightOption,
  type HotelOption,
  type POI
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Travel data methods
  getTravelRecommendation(intent: TripIntent): Promise<TripRecommendation>;
  getWeather(destination: string): Promise<WeatherData | null>;
  getLocation(destination: string): Promise<LocationData | null>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;

  constructor() {
    this.users = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Travel data methods - using mock data initially
  async getTravelRecommendation(intent: TripIntent): Promise<TripRecommendation> {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    // Use the user's origin or default to Delhi
    const origin = (intent.origin || "Delhi").substring(0, 3).toUpperCase();
    
    // Use the user's start date or default to a future date
    const startDate = intent.startDate || "2024-12-15";
    const departureTime1 = `${startDate}T09:00:00Z`;
    const arrivalTime1 = `${startDate}T11:30:00Z`;
    const departureTime2 = `${startDate}T14:00:00Z`;
    const arrivalTime2 = `${startDate}T16:45:00Z`;
    
    const mockFlights: FlightOption[] = [
      {
        id: randomUUID(),
        origin: origin,
        destination: intent.destination.substring(0, 3).toUpperCase(),
        departureTime: departureTime1,
        arrivalTime: arrivalTime1,
        duration: "2h 30m",
        price: intent.budgetBand === 'budget' ? 4500 : intent.budgetBand === 'luxury' ? 15000 : 8500,
        currency: "INR",
        airline: "Air India",
        stops: 0,
      },
      {
        id: randomUUID(),
        origin: origin,
        destination: intent.destination.substring(0, 3).toUpperCase(),
        departureTime: departureTime2,
        arrivalTime: arrivalTime2,
        duration: "2h 45m",
        price: intent.budgetBand === 'budget' ? 3800 : intent.budgetBand === 'luxury' ? 12000 : 7200,
        currency: "INR",
        airline: "IndiGo",
        stops: 0,
      },
    ];

    const mockHotels: HotelOption[] = [
      {
        id: randomUUID(),
        name: `${intent.destination} Beach Resort`,
        rating: 4.5,
        pricePerNight: intent.budgetBand === 'budget' ? 2500 : intent.budgetBand === 'luxury' ? 12000 : 6000,
        currency: "INR",
        amenities: ["Pool", "WiFi", "Breakfast", "Spa"],
        images: [],
        location: intent.destination,
        distance: "2.3 km from center",
      },
      {
        id: randomUUID(),
        name: `Grand ${intent.destination} Hotel`,
        rating: 4.2,
        pricePerNight: intent.budgetBand === 'budget' ? 1800 : intent.budgetBand === 'luxury' ? 9000 : 4500,
        currency: "INR",
        amenities: ["WiFi", "Breakfast", "Parking"],
        images: [],
        location: intent.destination,
        distance: "1.1 km from center",
      },
    ];

    const mockPOIs: POI[] = [
      {
        id: randomUUID(),
        name: `${intent.destination} Beach`,
        type: "Beach",
        description: "Beautiful sandy beach with crystal clear waters",
        rating: 4.7,
        priceLevel: 1,
        coordinates: { lat: 15.2993, lng: 74.1240 },
      },
      {
        id: randomUUID(),
        name: `${intent.destination} Fort`,
        type: "Historical",
        description: "Ancient fort with stunning architecture",
        rating: 4.5,
        priceLevel: 2,
        coordinates: { lat: 15.2833, lng: 74.1333 },
      },
      {
        id: randomUUID(),
        name: "Local Market",
        type: "Shopping",
        description: "Vibrant market with local crafts and food",
        rating: 4.3,
        priceLevel: 1,
        coordinates: { lat: 15.2900, lng: 74.1200 },
      },
    ];

    const flightCost = mockFlights[0].price * 2;
    const hotelCost = mockHotels[0].pricePerNight * 3;
    const activitiesCost = 3000;
    const foodCost = 2500;

    return {
      destination: {
        name: intent.destination,
        coordinates: { lat: 15.2993, lng: 74.1240 },
        country: "India",
        region: "Goa",
      },
      weather: {
        temperature: 28,
        condition: "Sunny",
        humidity: 65,
        windSpeed: 12,
        description: "Perfect beach weather",
      },
      flights: mockFlights,
      hotels: mockHotels,
      pointsOfInterest: mockPOIs,
      estimatedBudget: {
        min: flightCost + hotelCost + activitiesCost + foodCost,
        max: (flightCost + hotelCost + activitiesCost + foodCost) * 1.3,
        currency: "INR",
        breakdown: {
          flights: flightCost,
          accommodation: hotelCost,
          activities: activitiesCost,
          food: foodCost,
        },
      },
      bestTimeToVisit: "November to February",
      travelTips: [
        "Book accommodations in advance during peak season",
        "Try local seafood specialties",
        "Rent a scooter for easy transportation",
        "Visit beaches during sunrise for best experience",
      ],
    };
  }

  async getWeather(destination: string): Promise<WeatherData | null> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    
    return {
      temperature: 28,
      condition: "Sunny",
      humidity: 65,
      windSpeed: 12,
      description: "Perfect weather for outdoor activities",
    };
  }

  async getLocation(destination: string): Promise<LocationData | null> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    
    return {
      name: destination,
      coordinates: { lat: 15.2993, lng: 74.1240 },
      country: "India",
      region: "Goa",
    };
  }
}

export const storage = new MemStorage();
