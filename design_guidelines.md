# Design Guidelines: TripWeave AI Travel Recommender

## Design Approach

**Selected Approach:** Reference-Based with SaaS/Travel Product Inspiration

**Key References:**
- **Airbnb** - Card-based itinerary presentation, clear pricing hierarchy, trust-building layouts
- **Linear** - Modern typography, crisp spacing, purposeful animations
- **Stripe** - Elegant data tables, pricing breakdowns, investor-grade polish

**Design Principles:**
1. **Investor-First Storytelling:** Every screen should communicate value reduction (complexity → simplicity)
2. **Data Clarity:** Pricing breakdowns and metrics must be instantly scannable
3. **Interactive Confidence:** Graph editing feels fluid and professional, not experimental
4. **Bilingual Elegance:** EN/HI switching maintains visual hierarchy without layout shifts

**Pre-defined Brand Color:** #6B5BFF (purple/indigo) - user-specified, use as primary accent

---

## Typography System

**Font Stack:** 
- Primary: Inter (Google Fonts) - clean, professional, excellent multilingual support
- Monospace: JetBrains Mono - pricing breakdowns, developer-facing elements

**Hierarchy:**

**Display/Hero (Prompt Section):**
- Size: text-4xl md:text-5xl
- Weight: font-semibold
- Line height: leading-tight
- Letter spacing: tracking-tight

**Section Headers:**
- Size: text-2xl md:text-3xl
- Weight: font-semibold
- Line height: leading-snug

**Card Titles (Itinerary Options):**
- Size: text-xl
- Weight: font-semibold
- Line height: leading-snug

**Body Text:**
- Size: text-base (labels, descriptions)
- Weight: font-normal
- Line height: leading-relaxed

**Supporting/Meta Text:**
- Size: text-sm (badges, timestamps, hints)
- Weight: font-medium
- Line height: leading-normal

**Pricing/Numbers:**
- Size: text-2xl md:text-3xl (total price)
- Weight: font-bold
- Font: Monospace for all numeric values
- Tabular nums for alignment

---

## Layout & Spacing System

**Tailwind Spacing Primitives:** Use units of **4, 6, 8, 12, 16** for consistency
- Tight spacing: p-4, gap-4 (within cards)
- Standard spacing: p-6, gap-6 (between card sections)
- Section spacing: py-12, py-16 (major sections)
- Page margins: px-4 md:px-6 lg:px-8

**Container Strategy:**
- Max width: max-w-7xl (main content)
- Pricing drawer: max-w-md
- Graph canvas: Full bleed within card
- Command palette: max-w-2xl centered

**Grid Patterns:**
- Itinerary options: grid-cols-1 md:grid-cols-3 gap-6
- Pricing line items: Single column, gap-2
- Investor metrics: grid-cols-2 gap-4
- POI cards: grid-cols-1 gap-3

---

## Core Components

### 1. Command Palette (Global Prompt)

**Structure:**
- Fixed center position with backdrop blur
- Input: Elevated card (rounded-2xl, shadow-2xl)
- Height: Large touch target (h-14)
- Icon: Magnifying glass left, loading spinner right
- Placeholder: "Where do you want to go? Tell me everything..." (subtle, italic)

**Follow-up Questions (Dialog):**
- Modal overlay with backdrop-blur-sm
- Questions stack vertically, gap-6
- Each question: Label (text-sm font-medium) + Input/Select (h-12)
- Max 4 questions, progress indicator dots at bottom
- Primary CTA: "Generate Plans" (full width, h-12)

### 2. Itinerary Option Cards

**Card Container:**
- Border: rounded-2xl
- Shadow: shadow-lg hover:shadow-2xl (transition)
- Padding: p-6
- Structure (top to bottom):
  1. Header: Title + "Why this plan" rationale (gap-4)
  2. Badges Row: Weather Fit + Area Fit scores (gap-2)
  3. Key Metrics: Nights/Legs/POIs in grid-cols-3 (text-center, gap-2)
  4. Price Display: Large monospace total with ₹ symbol
  5. CTA: "View Breakdown" button (w-full, h-10)

**Badge Specifications:**
- Shape: rounded-full, px-4, py-1.5
- Typography: text-xs font-medium uppercase tracking-wide
- Icons: 16px, left-aligned with 0.5 spacing
- Score display: "85/100" format

### 3. Pricing Breakdown Drawer

**Drawer Layout:**
- Slide from right, w-full md:w-96
- Header: "Price Breakdown" + Close (sticky, p-6, border-b)
- Content: Scrollable, p-6
- Line items structure:
  - Label (text-sm) + Amount (text-base monospace, tabular-nums)
  - Each item: flex justify-between, py-3, border-b last:border-0
- Total section: Sticky bottom, p-6, border-t-2
  - "Total" label (text-lg font-semibold)
  - Amount (text-3xl font-bold monospace)
- Disclaimer: text-xs, opacity-70, italic

### 4. React Flow Map (Interactive Graph)

**Canvas Container:**
- Contained in Card with rounded-2xl
- Min height: h-96 md:h-[600px]
- Background: Subtle grid pattern (dot matrix, low opacity)
- Controls: Floating top-right (zoom in/out/fit, rounded-lg, shadow-md)

**Node Styling:**
- Shape: rounded-2xl
- Padding: p-4
- Min width: w-48
- Typography: text-sm font-medium (label), text-xs (meta)
- Icons: 24px, top-left corner
- Node types:
  - City/Origin: Larger (w-56), distinct treatment
  - Hotel: Medium, star rating visible
  - POI: Compact, tags visible
- Selected state: ring-4 with brand color offset

**Edge Styling:**
- Stroke: dotted (stroke-dasharray: 5,5)
- Stroke width: 2px
- Animated flow: Subtle pulse animation on active edges
- Arrows: Rounded, 8px size

**Context Menu (Dialog):**
- Appears on node right-click
- Options stack: Remove POI, Change Hotel Tier, View Details
- Each option: h-10, px-4, hover state

### 5. Investor Value Overlay (Sheet)

**Sheet Position:**
- Slide from right, w-80
- Floating trigger: Fixed top-right, rounded-l-2xl, shadow-lg
- Trigger text: "Why This Matters" with arrow icon

**Content Structure:**
- Header: "Conversion Impact" (text-xl font-semibold, p-6)
- KPI Cards: grid-cols-1 gap-4, p-6
  - Each KPI: rounded-xl, p-4
  - Metric: text-2xl font-bold monospace
  - Label: text-sm
  - Delta indicator: Arrow up/down with percentage
- Before/After Funnel: Simple vertical bars with labels
- Footer: "Demo Metrics" disclaimer (text-xs, italic)

### 6. Language Toggle

**Position:** Top-right header
- Component: Switch with labels "EN | HI"
- Container: flex items-center gap-2
- Typography: text-sm font-medium
- Active label: Slightly larger or bolder treatment

---

## Animation Guidelines

**Philosophy:** Minimal, purposeful animations only. Investor demos require polish, not distraction.

**Permitted Animations:**
- Card hover: shadow-lg → shadow-2xl (transition-shadow duration-300)
- Drawer/Sheet entry: slide-in-right (duration-300 ease-out)
- Dialog fade: opacity + scale (duration-200)
- Price updates: Number counter (duration-500 ease-in-out)
- React Flow edge pulse: Subtle dasharray animation (2s infinite)
- Loading states: Spinner rotation only

**Forbidden:**
- Page transitions
- Excessive micro-interactions
- Parallax effects
- Background animations

---

## Images & Visual Assets

**Icons:** 
- Use Lucide React (included with shadcn/ui)
- Sizes: 16px (inline), 20px (buttons), 24px (headers), 32px (feature icons)

**No Hero Image Required** - This is a utility-first demo with command palette entry point

**Illustrations:**
- React Flow canvas IS the visual centerpiece
- Consider subtle map texture in graph background
- POI nodes can include category icons (museum, restaurant, park)

**Image Placeholders:**
- Hotel cards: 16:9 aspect ratio, rounded-t-xl
- Use consistent placeholder pattern if needed (subtle gradient or low-opacity pattern)

---

## Responsive Behavior

**Breakpoints:**
- Mobile: Single column, stacked cards, full-width drawers
- Tablet (md:): 2-column option cards, side drawers
- Desktop (lg:): 3-column options, React Flow gets more height

**Touch Targets:**
- Minimum: h-10 (40px) for all interactive elements
- Inputs: h-12 (48px)
- Primary CTAs: h-12

**Graph Responsiveness:**
- Mobile: Pan/zoom only, no drag-to-edit
- Desktop: Full interactivity with context menus

---

## Accessibility Specifications

- Focus-visible: ring-2 ring-offset-2 with brand color
- Color contrast: All text meets WCAG AA (4.5:1 minimum)
- Keyboard navigation: Tab order follows visual hierarchy
- Screen reader: Proper ARIA labels for all interactive elements
- Pricing announcements: aria-live regions for price updates
- Graph nodes: Focusable with keyboard shortcuts (arrow keys to navigate)