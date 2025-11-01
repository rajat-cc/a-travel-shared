import { sql } from "drizzle-orm";
import { pgTable, text, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Travel Intent Schema (for search requests)
export const tripIntentSchema = z.object({
  origin: z.string().min(2),
  destination: z.string().min(2),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  tripType: z.enum(['solo', 'couple', 'family', 'business']),
  budgetBand: z.enum(['budget', 'mid-range', 'premium', 'luxury']),
  travelers: z.number().min(1).max(20),
  dateFlexibility: z.enum(['fixed', 'flexible']),
});

export type TripIntent = z.infer<typeof tripIntentSchema>;

// API Response Schemas
export const weatherDataSchema = z.object({
  temperature: z.number(),
  condition: z.string(),
  humidity: z.number(),
  windSpeed: z.number(),
  description: z.string(),
});

export type WeatherData = z.infer<typeof weatherDataSchema>;

export const locationDataSchema = z.object({
  name: z.string(),
  coordinates: z.object({
    lat: z.number(),
    lng: z.number(),
  }),
  country: z.string(),
  region: z.string().optional(),
});

export type LocationData = z.infer<typeof locationDataSchema>;

export const flightOptionSchema = z.object({
  id: z.string(),
  origin: z.string(),
  destination: z.string(),
  departureTime: z.string(),
  arrivalTime: z.string(),
  duration: z.string(),
  price: z.number(),
  currency: z.string(),
  airline: z.string(),
  stops: z.number(),
});

export type FlightOption = z.infer<typeof flightOptionSchema>;

export const hotelOptionSchema = z.object({
  id: z.string(),
  name: z.string(),
  rating: z.number(),
  pricePerNight: z.number(),
  currency: z.string(),
  amenities: z.array(z.string()),
  images: z.array(z.string()),
  location: z.string(),
  distance: z.string().optional(),
});

export type HotelOption = z.infer<typeof hotelOptionSchema>;

export const poiSchema = z.object({
  id: z.string(),
  name: z.string(),
  type: z.string(),
  description: z.string(),
  rating: z.number().optional(),
  priceLevel: z.number().optional(),
  coordinates: z.object({
    lat: z.number(),
    lng: z.number(),
  }),
  images: z.array(z.string()).optional(),
});

export type POI = z.infer<typeof poiSchema>;

// Complete Recommendation Response
export const tripRecommendationSchema = z.object({
  destination: locationDataSchema,
  weather: weatherDataSchema,
  flights: z.array(flightOptionSchema),
  hotels: z.array(hotelOptionSchema),
  pointsOfInterest: z.array(poiSchema),
  estimatedBudget: z.object({
    min: z.number(),
    max: z.number(),
    currency: z.string(),
    breakdown: z.object({
      flights: z.number(),
      accommodation: z.number(),
      activities: z.number(),
      food: z.number(),
    }),
  }),
  bestTimeToVisit: z.string(),
  travelTips: z.array(z.string()),
});

export type TripRecommendation = z.infer<typeof tripRecommendationSchema>;

// API Error Response
export const apiErrorSchema = z.object({
  error: z.string(),
  message: z.string(),
  code: z.string().optional(),
});

export type APIError = z.infer<typeof apiErrorSchema>;
