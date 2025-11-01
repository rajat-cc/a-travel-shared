# TripWeave SDK Design Guidelines (Compacted)

## Design Philosophy

**Framework**: shadcn/ui with modern B2B SaaS aesthetics (Linear, Vercel, Stripe)

**Core Principles**:
- Clarity over decoration - every element supports comprehension
- Progressive disclosure - reveal complexity when needed
- Spatial hierarchy reflects data relationships
- Immediate feedback for all interactions

---

## Typography

**Fonts**: 
- UI: `Inter` (Google Fonts)
- Numbers/Prices: `JetBrains Mono`

**Scale**:
```
H1: text-4xl font-bold tracking-tight
H2: text-2xl font-semibold tracking-tight
H3: text-lg font-semibold
Body Large: text-base font-medium
Body: text-sm font-normal
Small: text-xs font-medium
Caption: text-xs font-normal text-muted-foreground
Prices: font-mono text-lg font-semibold tabular-nums
```

**Rules**:
- `tracking-tight` on headings
- `tabular-nums` on all numbers
- `font-medium` on interactive elements
- `max-w-prose` for multi-line text

---

## Spacing System

**Standard Units**: 4, 6, 8, 12, 16 (Tailwind scale)

**Containers**:
```
Full viewport: min-h-screen
Wide content: max-w-7xl mx-auto px-6
Narrow content: max-w-2xl mx-auto
Cards: max-w-md
```

**Rhythm**:
```
Section padding: py-16 (desktop), py-12 (mobile)
Card padding: p-6
Major sections: space-y-12
Related elements: space-y-6
List items: space-y-4
Button groups: gap-4
Icon-label: gap-3
Tags: gap-2
```

---

## Components

### Command Palette
- Container: `max-w-2xl mx-auto mt-12`
- Input: `h-14 text-base rounded-xl` with inset shadow
- Submit: `h-14 rounded-lg` adjacent to input
- Language toggle: Top-right `Switch` with EN/HI labels
- Follow-ups: `Dialog max-w-md` with 2-4 large touch buttons

### Option Cards
```
Container: rounded-2xl shadow-sm → shadow-md (hover)
Header: 
  - Title: text-lg font-semibold
  - Price: font-mono text-2xl font-bold (right-aligned)
Badges: Flex gap-2 (Weather/Area Fit scores 0-100)
Rationale: text-sm text-muted-foreground max-w-prose
Quick specs: Grid with text-xs icons
CTA: Full-width Button h-11
```

### Price Breakdown Drawer
```
Width: w-full md:w-96 (right slide)
Header: text-xl font-semibold pb-4 border-b
Line items:
  - flex justify-between py-3 border-b border-dashed
  - Label: text-sm font-medium
  - Amount: font-mono text-sm font-semibold tabular-nums
Total: 
  - pt-4 text-base font-bold
  - Amount: font-mono text-2xl font-bold
CTA: Button h-12 full-width at bottom
```

### React Flow Map
```
Canvas: h-[600px] rounded-xl border-2

CityGroup rectangles:
  - rx="16" padding-24px
  - Title: text-sm font-bold uppercase tracking-wide
  - Dashed border stroke-dasharray="8,4" (destinations)
  - Solid border (origin)

Hotel nodes (inside groups):
  - rounded-lg ~140px width
  - Name: text-xs font-semibold truncate
  - Tier badge + price: font-mono text-xs

POI nodes (inside groups):
  - Circular/pill ~100px width
  - Icon + text-xs truncate
  - Duration: text-2xs

Intercity edges:
  - stroke-dasharray="6,6" stroke-width="2"
  - Label: rounded-md px-3 py-1.5 (transport icon, mode, duration, price)
  - Insert stop: Circular + button h-6 w-6 at midpoint

Controls: Bottom-right rounded-lg
Menus: Dialog for actions, Select for tier changes
```

### Insert Stop Dialog
```
max-w-md centered
Title: text-lg font-semibold
Content: Select with typeahead + impact preview (+X hours, ~₹Y)
Actions: Cancel (secondary) + Confirm (primary)
```

### Investor Value Sheet
```
Width: w-full md:w-[400px] (right slide)
Header: text-xl font-bold pb-4

KPI cards (grid-cols-2 gap-4):
  - rounded-lg border p-4
  - Value: font-mono text-3xl font-bold
  - Label: text-xs uppercase tracking-wide text-muted-foreground
  - Change: Badge with ↓ arrow

Before/After funnel: Horizontal bars showing step reduction
Disclaimer: Alert component bottom (text-xs)
```

### Language Toggle
- Position: Fixed top-right z-50
- Component: `Switch` with EN/HI labels or flags
- Active state: Visual emphasis

---

## Animations (Framer Motion)

```javascript
Button tap: whileTap={{ scale: 0.98 }} (spring)
Card hover: whileHover={{ y: -4 }} transition={{ type: "spring", stiffness: 300 }}
Dialog: initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
Drawer: initial={{ x: "100%" }} animate={{ x: 0 }}
Badge: Subtle scale pulse on updates
Loading: Skeleton shimmer
Edge insert: Smooth path transition={{ duration: 0.4 }}
Price: Count-up number animation
```

---

## Interactive States

**Focus**: `focus-visible:ring-2 focus-visible:ring-offset-2` (all interactive elements)

**Hover**:
- Cards: Shadow elevation increase
- Buttons: Brightness shift
- Map nodes: Border emphasis + scale
- Edges: Stroke width increase

**Active**: Buttons scale down slightly

**Loading**: 
- Skeleton loaders matching content
- Button spinners during operations
- Disabled: `opacity-50 cursor-not-allowed`

**Error**: Red accent + message below field, Alert banner for network errors

---

## Accessibility (WCAG AA)

- Touch targets: Minimum `44x44px`
- ARIA labels on icon-only buttons
- Landmarks: `<main>`, `<nav>`, `<aside>`
- Dialogs: `role="dialog"` with focus trapping
- Tooltips for keyboard shortcuts
- `aria-live` for dynamic price/status updates
- High contrast ratios maintained
- Skip links for keyboard navigation

---

## Visual Standards

**Borders**: Use shadows for elevation; `border-dashed` for editable states

**Shadows**: `shadow-sm` (default), `shadow-md` (cards), `shadow-lg` (dialogs/drawers)

**Corners**: `rounded-2xl` (containers), `rounded-xl` (cards), `rounded-lg` (buttons), `rounded-md` (small elements)

**Icons**: Heroicons - `h-5 w-5` (UI), `h-4 w-4` (badges)

**Disclaimer**: Fixed bottom banner with `backdrop-blur-sm`, dismissible - "Prices simulated for demo" with warning icon

**Empty States**: Centered illustration + encouraging copy

---

## Grid Patterns

```
Options: grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
Metrics: grid-cols-2 gap-4
Breakdowns: Single column space-y-4
```