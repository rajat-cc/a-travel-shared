# TripWeave AI Travel Recommender

## Overview

TripWeave is an AI-powered travel planning application designed to reduce cognitive load by presenting bundled itinerary options with single, transparent pricing. The system generates three tier-based travel plans (Frugal, Balanced, Premium) and allows users to interactively edit itineraries through a visual graph interface. The application emphasizes investor-grade polish with clear pricing breakdowns, bilingual support (English/Hindi), and metrics highlighting conversion improvements over traditional travel planning workflows.

## Recent Changes (October 29, 2025)

### API Integration Infrastructure
- Replaced setTimeout delays with TanStack Query mutations for real-time API calls
- Created comprehensive backend API structure in `server/routes.ts` with `/api/travel/recommend` endpoint
- Defined travel data schemas in `shared/schema.ts` for trips, itineraries, flights, hotels, and POIs
- Fixed API request parameter order bug in `apiRequest` function calls
- Backend currently returns mock data but is structured for seamless API service integration

### Mobile Responsiveness
- Added automatic mobile detection at 768px breakpoint
- Implemented dual-view system for TripFlowMap:
  - Mobile: Auto-switches to scrollable list view showing cities, hotels, POIs, custom places, and pricing
  - Desktop: Manual toggle button for switching between map and list views
- List view properly displays all trip information including custom place labels
- View-specific elements (pricing panel, add place button) conditionally render based on active view

### Search Flow Improvements
- Restructured trip details into 2 substeps with animated progress indicator
- Step 1: Destination selection
- Step 2: Trip profile (type + budget)
- Step 3: Timing details (travelers + date flexibility)
- All steps use proper loading states and error handling

### Accessibility Enhancements
- Added Escape keyboard shortcut to reset search state
- Implemented aria-live regions for screen reader announcements
- All interactive elements include data-testid attributes for automated testing
- Focus management for dialogs and context menus

### API Setup Documentation
- Created `API_SETUP_GUIDE.md` with step-by-step instructions for free-tier API integration
- Services covered: OpenWeather (weather data), Mapbox (geocoding), Amadeus (flights/hotels)
- Backend proxy architecture documented for secure API key management
- Response normalization patterns for consistent frontend data structure

### Testing & Quality Assurance
- End-to-end test passed successfully covering:
  - Complete 3-step search flow
  - React Flow map functionality
  - Mobile responsive view switching
  - Desktop toggle functionality
  - Custom place creation and display in both views

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript, using Vite as the build tool and development server.

**UI Component System**: The application uses shadcn/ui components built on Radix UI primitives, providing accessible, composable components with Tailwind CSS styling. Components are locally installed rather than fetched externally, ensuring consistency and offline capability.

**Routing**: Client-side routing is handled by Wouter, a lightweight React router. The main route serves the Home page with itinerary planning functionality.

**State Management**: TanStack Query (React Query) manages server state and API interactions, with custom query clients configured for authentication handling and caching strategies. Local component state is managed with React hooks.

**Styling Approach**: Tailwind CSS with a custom design system extending the base configuration. The theme supports:
- Custom color palette using HSL color space for light/dark mode
- CSS variables for theme switching
- Brand color (#6B5BFF purple/indigo) as primary accent
- Typography using Inter (primary) and JetBrains Mono (monospace) fonts
- Custom border radius values (9px, 6px, 3px)
- Elevation system using rgba overlays for hover/active states

**Interactive Graph Editor**: React Flow (@xyflow/react) powers the visual itinerary editor, allowing users to:
- View travel plans as node-based graphs (cities, hotels, POIs)
- Drag and reposition elements
- Use context menus to remove POIs or swap hotel tiers
- See real-time price updates when modifications are made

**Animation System**: Framer Motion provides smooth transitions and micro-interactions throughout the UI.

**Internationalization**: Custom i18n implementation with translation dictionaries for English and Hindi, persisted to localStorage. Language switching maintains visual hierarchy without layout shifts.

### Backend Architecture

**Server Framework**: Express.js running on Node.js with TypeScript, using ESM modules.

**Development Setup**: Custom Vite middleware integration allows HMR (Hot Module Reload) during development while serving the React application through Express in production.

**API Structure**: RESTful API design with routes prefixed by `/api`. The routes module is designed to register application endpoints, though core business logic is currently being developed.

**Storage Layer**: Abstract storage interface (`IStorage`) with initial in-memory implementation (`MemStorage`). This design allows easy migration to persistent databases without changing application logic. The interface supports basic CRUD operations for user management.

**Session Management**: Configured to use connect-pg-simple for PostgreSQL-backed sessions, enabling distributed session storage when needed.

**Request Logging**: Custom middleware logs API requests with path, method, status code, duration, and truncated response bodies for debugging.

### Data Storage Solutions

**Database**: PostgreSQL accessed through Neon's serverless driver (@neondatabase/serverless), enabling connection pooling and edge-compatible database access.

**ORM**: Drizzle ORM provides:
- Type-safe database queries with TypeScript
- Schema definitions in code (shared/schema.ts)
- Zod integration for runtime validation (drizzle-zod)
- Migration management through drizzle-kit

**Schema Design**: Currently implements a users table with UUID primary keys, unique usernames, and password storage. The schema is designed to be extended with trip-related tables for itineraries, preferences, and saved plans.

**Migration Strategy**: Drizzle Kit handles schema migrations with a `db:push` command for development and a migrations directory for production deployments.

### Authentication and Authorization

**Approach**: Session-based authentication prepared with cookie management and secure session storage. The infrastructure is in place but core authentication flows (login, registration, password hashing) are to be implemented.

**Security Considerations**: 
- Express JSON body parser with raw body verification
- Strict file system access controls in Vite configuration
- CORS and credential handling configured for cross-origin requests

### Design System

**Color System**: The application uses a sophisticated color system based on HSL values with CSS custom properties, supporting both light and dark modes. Buttons and interactive elements use an elevation system with transparent overlays rather than solid color changes.

**Component Variants**: Components follow a variant-based design system using class-variance-authority, providing consistent styling patterns across default, outline, secondary, destructive, and ghost variants.

**Responsive Design**: Mobile-first approach with breakpoints managed through Tailwind's responsive modifiers. The TripFlowMap component includes intelligent view switching:
- Automatic list view on mobile devices (screens < 768px)
- Manual toggle between map and list views on desktop
- List view displays cities, hotels, POIs, custom places, and pricing in a scrollable card format
- Map view shows interactive React Flow canvas with dynamic pricing panel

**Accessibility**: Radix UI primitives ensure ARIA compliance, keyboard navigation, and screen reader support across all interactive components. Additional features include:
- Escape key to reset search state
- Focus outlines on interactive elements
- Aria-live regions for screen reader announcements
- Keyboard-accessible dialogs and context menus

## External Dependencies

### Third-Party UI Libraries
- **@radix-ui/react-\***: Comprehensive suite of unstyled, accessible UI primitives (accordion, dialog, dropdown, popover, select, tabs, toast, etc.)
- **shadcn/ui**: Pre-built component library built on Radix UI with Tailwind styling
- **@xyflow/react**: Interactive node-based graph editor for itinerary visualization
- **framer-motion**: Animation library for smooth transitions and micro-interactions
- **cmdk**: Command palette component for search and quick actions
- **react-day-picker**: Date selection component for calendar interactions
- **vaul**: Drawer component for mobile-friendly bottom sheets

### Data Management
- **@tanstack/react-query**: Server state management with caching, refetching, and background updates
- **react-hook-form**: Form state management with validation
- **@hookform/resolvers**: Validation resolver for integrating Zod with React Hook Form
- **zod**: Runtime type validation and schema definition

### Database & Backend
- **drizzle-orm**: TypeScript ORM for type-safe database queries
- **drizzle-zod**: Integration between Drizzle schemas and Zod validation
- **@neondatabase/serverless**: Serverless PostgreSQL driver for edge-compatible connections
- **connect-pg-simple**: PostgreSQL-backed session store for Express

### Development Tools
- **vite**: Fast build tool and development server
- **@vitejs/plugin-react**: Vite plugin for React Fast Refresh
- **@replit/vite-plugin-\***: Replit-specific development tools (error overlay, cartographer, dev banner)
- **tsx**: TypeScript execution for development server
- **esbuild**: Fast JavaScript bundler for production builds

### Utilities
- **date-fns**: Date manipulation and formatting
- **clsx** & **tailwind-merge**: Utility for conditional CSS class composition
- **class-variance-authority**: Variant-based component styling system
- **nanoid**: Compact unique ID generation
- **wouter**: Lightweight client-side router

### Fonts
- **Google Fonts**: Inter (primary UI font) and JetBrains Mono (monospace for pricing/code)

### Future Integration Points
The architecture is designed to integrate with travel service providers:
- Transport providers (flight/train APIs like Amadeus)
- Lodging providers (hotel search APIs)
- Places/POI providers (OpenTripMap or similar)
- Weather data providers (OpenWeather API)

These integrations will follow a provider interface pattern with fixture-based fallbacks for deterministic development and testing.