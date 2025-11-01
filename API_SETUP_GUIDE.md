# API Integration Setup Guide

This guide will help you set up free-tier API accounts to power the AI Travel Recommender with real-time data.

## 🎯 Overview

The application currently uses mock data. To enable real-time travel recommendations, you'll need to set up accounts with these free-tier services:

1. **OpenWeather API** - Weather data (1,000 calls/day free)
2. **Mapbox API** - Location geocoding and maps (100,000 requests/month free)
3. **Amadeus for Developers** - Flights and hotels data (sandbox available)

## 📋 Step-by-Step Setup

### 1. OpenWeather API

**Purpose:** Real-time weather data for destinations

**Steps:**
1. Visit https://openweathermap.org/api
2. Click "Sign Up" in the top right
3. Create a free account
4. Verify your email
5. Go to "API keys" section in your account
6. Copy your API key (it may take a few hours to activate)
7. Add to Replit Secrets: `OPENWEATHER_API_KEY=your_key_here`

**Free Tier Limits:**
- 1,000 API calls per day
- Current weather data
- 5-day forecast

**Documentation:** https://openweathermap.org/current

---

### 2. Mapbox API

**Purpose:** Geocoding (converting city names to coordinates) and map display

**Steps:**
1. Visit https://www.mapbox.com/
2. Click "Sign Up" 
3. Create a free account
4. Go to your Account page
5. Find "Access tokens" section
6. Copy your default public token
7. Add to Replit Secrets: `MAPBOX_API_KEY=your_token_here`

**Free Tier Limits:**
- 100,000 geocoding requests per month
- 50,000 map loads per month

**Documentation:** https://docs.mapbox.com/api/search/geocoding/

---

### 3. Amadeus for Developers

**Purpose:** Flight and hotel search data

**Steps:**
1. Visit https://developers.amadeus.com/
2. Click "Register" 
3. Create a free account
4. Go to "My Self-Service Workspace"
5. Create a new app
6. Copy your **API Key** and **API Secret**
7. Add to Replit Secrets:
   - `AMADEUS_API_KEY=your_key_here`
   - `AMADEUS_API_SECRET=your_secret_here`

**Free Tier Limits (Test Environment):**
- 1,000 transactions per month
- Access to most APIs in test mode
- Cached data (may not be real-time)

**Note:** The free tier uses test data. For production, you'll need to apply for a production API key.

**Documentation:** https://developers.amadeus.com/self-service

---

## 🔐 Adding Secrets to Replit

### Method 1: Using Replit UI
1. Click on the "Tools" icon in the left sidebar
2. Select "Secrets"
3. Click "New Secret"
4. Enter the key name (e.g., `OPENWEATHER_API_KEY`)
5. Paste your API key value
6. Click "Add Secret"

### Method 2: Using .env file (Development Only)
**⚠️ Warning:** Never commit .env files to public repositories!

Create a `.env` file in the root directory:
```bash
OPENWEATHER_API_KEY=your_key_here
MAPBOX_API_KEY=your_key_here
AMADEUS_API_KEY=your_key_here
AMADEUS_API_SECRET=your_secret_here
```

---

## 🔧 Backend Implementation Status

### ✅ Already Implemented

The backend is ready to integrate with these APIs:

**File Structure:**
- `server/routes.ts` - API endpoints for travel recommendations
- `server/storage.ts` - Data layer (currently using mock data)
- `shared/schema.ts` - TypeScript types for all API responses

**Available Endpoints:**
- `POST /api/travel/recommend` - Get complete travel recommendations
- `GET /api/weather/:destination` - Get weather for a destination
- `GET /api/location/:destination` - Geocode a destination

### 🚧 Next Steps (Once You Have API Keys)

You'll need to update `server/storage.ts` to replace mock data with real API calls:

```typescript
// Example: Replace mock weather data
async getWeather(destination: string): Promise<WeatherData | null> {
  const apiKey = process.env.OPENWEATHER_API_KEY;
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${destination}&appid=${apiKey}&units=metric`
  );
  const data = await response.json();
  
  return {
    temperature: data.main.temp,
    condition: data.weather[0].main,
    humidity: data.main.humidity,
    windSpeed: data.wind.speed,
    description: data.weather[0].description,
  };
}
```

---

## 📊 API Usage Tracking

**Recommended approach:**
- Start with mock data to test the UI
- Add API keys one at a time
- Monitor your usage in each provider's dashboard
- Implement caching to reduce API calls

**Cost-saving tips:**
1. **Cache weather data** - Weather doesn't change every second
2. **Batch geocoding requests** - Store common destinations
3. **Use test mode** - Amadeus sandbox for development

---

## 🎨 Current Implementation

The frontend already has:
- ✅ TanStack Query for efficient API calls
- ✅ Loading states with animations
- ✅ Error handling with retry
- ✅ Bilingual support (EN/HI)
- ✅ Responsive design
- ✅ Accessibility (aria-live, keyboard shortcuts)

---

## 🚀 Testing the Integration

### With Mock Data (Current):
1. Search for any destination
2. See mock results immediately
3. All UI features work

### With Real APIs (Once configured):
1. Add API keys to Replit Secrets
2. Update `server/storage.ts` methods
3. Restart the application
4. Search for a real destination
5. Verify real-time data appears

---

## ⚠️ Important Notes

1. **API Key Security**
   - Never commit API keys to git
   - Always use environment variables
   - Use Replit Secrets for production

2. **Rate Limiting**
   - Implement request throttling
   - Add caching for repeated queries
   - Monitor usage dashboards

3. **Error Handling**
   - All endpoints already handle errors
   - Graceful fallbacks in place
   - User-friendly error messages

4. **Production Readiness**
   - Current setup works for demos/MVP
   - For production, consider paid tiers
   - Implement proper monitoring

---

## 📞 Support

If you encounter issues:

1. **OpenWeather:** https://openweathermap.org/faq
2. **Mapbox:** https://docs.mapbox.com/help/
3. **Amadeus:** https://developers.amadeus.com/support

---

## ✨ Optional Enhancements

Once basic integration works, consider:

1. **Flight price alerts** - using Amadeus webhooks
2. **Hotel availability** - real-time inventory
3. **Multi-city routing** - complex itineraries
4. **Weather forecasts** - 7-day outlook
5. **Places of Interest** - Google Places API (also has free tier)

---

**Last Updated:** October 29, 2025
**Status:** Ready for API integration - just add your keys!
