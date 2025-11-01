import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { tripIntentSchema, type TripRecommendation } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Travel Recommendation API
  app.post("/api/travel/recommend", async (req, res) => {
    try {
      const validatedIntent = tripIntentSchema.parse(req.body);
      
      const recommendation = await storage.getTravelRecommendation(validatedIntent);
      
      res.json(recommendation);
    } catch (error: any) {
      if (error.name === 'ZodError') {
        return res.status(400).json({
          error: 'Validation Error',
          message: 'Invalid search parameters',
          details: error.errors,
        });
      }
      
      console.error('Travel recommendation error:', error);
      res.status(500).json({
        error: 'Internal Server Error',
        message: 'Failed to fetch travel recommendations',
      });
    }
  });

  // Weather API endpoint
  app.get("/api/weather/:destination", async (req, res) => {
    try {
      const { destination } = req.params;
      const weather = await storage.getWeather(destination);
      
      if (!weather) {
        return res.status(404).json({
          error: 'Not Found',
          message: 'Weather data not available for this destination',
        });
      }
      
      res.json(weather);
    } catch (error) {
      console.error('Weather fetch error:', error);
      res.status(500).json({
        error: 'Internal Server Error',
        message: 'Failed to fetch weather data',
      });
    }
  });

  // Location geocoding endpoint
  app.get("/api/location/:destination", async (req, res) => {
    try {
      const { destination } = req.params;
      const location = await storage.getLocation(destination);
      
      if (!location) {
        return res.status(404).json({
          error: 'Not Found',
          message: 'Location not found',
        });
      }
      
      res.json(location);
    } catch (error) {
      console.error('Location fetch error:', error);
      res.status(500).json({
        error: 'Internal Server Error',
        message: 'Failed to fetch location data',
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
