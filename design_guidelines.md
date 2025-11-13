# Easemyflow Design Guidelines

## Design Approach
**Reference-Based Hybrid**: Drawing from Linear's minimalist typography, Vercel's gradient sophistication, and Stripe's clean data presentation. This approach balances the marketing appeal needed for the landing page with the utility-focused clarity required for dashboards.

## Typography System
- **Primary Font**: Inter (via Google Fonts CDN)
- **Hierarchy**:
  - Hero Headlines: text-5xl md:text-6xl lg:text-7xl, font-bold, tracking-tight
  - Section Headers: text-3xl md:text-4xl, font-semibold
  - Card Titles: text-xl md:text-2xl, font-semibold
  - Body Text: text-base md:text-lg, font-normal
  - Small Labels: text-sm, font-medium
  - Dashboard Stats: text-2xl md:text-3xl, font-bold (numbers), text-sm text-gray-500 (labels)

## Layout System
**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24
- Component padding: p-4 to p-8
- Section spacing: py-12 md:py-20 lg:py-24
- Card gaps: gap-4 md:gap-6
- Container max-width: max-w-7xl for content, max-w-6xl for forms

## Component Library

### Landing Page Components
**Hero Section** (90vh):
- Large hero image with gradient overlay (indigo-to-violet)
- Centered headline + subheadline + dual CTAs
- Blur-backed buttons on image (bg-white/10 backdrop-blur-lg)
- Floating credit badge ("Start with 100 free credits")

**Featured Apps Carousel**:
- Horizontal scroll on mobile, 3-column grid on desktop
- Cards with app image, name, category pill, and credit cost badge
- Hover: subtle scale (hover:scale-105 transition-transform)

**Deals Section**:
- 2-column grid (image left, content right) alternating
- Deal cards with teal accent borders

**Use Cases Grid**:
- 3-column grid with icon + title + description
- Icons from Heroicons (outline style)

**Testimonials**:
- 2-column grid with customer photo, quote, name, title
- Subtle shadow cards (shadow-lg)

### App Gallery (/apps)
- Masonry-style grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Filter pills at top (categories)
- App cards: image (aspect-video), title, description (2 lines truncate), category pill, credit cost, priority badge

### App Details Page
- Split layout: 60/40 (image/content on desktop)
- Dynamic form with input fields based on admin config
- Prominent "Deploy App" button with credit cost display
- "How it Works" accordion section
- Use cases as numbered list with gradient bullets

### User Dashboard
- Top stats row: 4-column grid (Total Credits, Apps Used, This Month Spend, Member Since)
- Main content: 2-column layout (Transaction History left, Active Apps right on desktop)
- Transaction table with alternating row colors
- "Buy Credits" sticky button (bottom-right on mobile, top-right on desktop)

### Admin Dashboard
- Sidebar navigation (fixed on desktop, collapsible on mobile)
- Main content area with tabs for different management sections
- Data tables with search, sort, pagination
- Analytics charts using simple bar/line charts
- Quick action buttons for add/edit operations

### Forms & Inputs
- Input fields: border-2 border-gray-200 focus:border-indigo-500 rounded-lg px-4 py-3
- Labels: text-sm font-medium mb-2
- Error states: border-red-500 with text-red-600 helper text
- Submit buttons: Full width on mobile, auto width on desktop

### Cards
- Standard card: rounded-xl shadow-md border border-gray-100 p-6
- Hover cards: hover:shadow-xl transition-shadow
- Gradient accent cards (for featured items): border with gradient from indigo to violet

### Buttons
- Primary: Gradient background (indigo to violet), white text, rounded-lg px-6 py-3
- Secondary: Border with gradient, transparent bg, gradient text
- Ghost: No border, gradient text only
- All buttons: font-semibold, transition-all, disabled:opacity-50

### Navigation
- Top navbar: backdrop-blur-md bg-white/80, sticky
- Logo left, navigation center, auth/profile right
- Mobile: Hamburger menu with slide-in drawer

### Data Displays
- Stats cards: Large number (gradient text), small label below
- Tables: Striped rows, sticky header, responsive (cards on mobile)
- Charts: Minimal grid lines, gradient fills for areas, indigo/violet/teal color scheme

## Images
**Landing Page Hero**: Full-width hero image showing abstract digital workflow/dashboard visualization with purple-teal gradient overlay (opacity-30). Position: top of landing page, 90vh height.

**App Gallery**: Each app card requires a representative app screenshot or icon (aspect-video, 16:9 ratio, rounded-t-xl). These showcase individual app interfaces.

**Deals Section**: Product/promotional images for each deal (aspect-square on mobile, aspect-video on desktop, rounded-lg).

**Testimonial Section**: Circular customer avatars (w-16 h-16, rounded-full) positioned left of testimonial text.

## Animation Principles
- Minimal, purposeful only
- Page transitions: Fade-in on load (opacity-0 to opacity-100, 300ms)
- Card hovers: Scale and shadow only (hover:scale-105 hover:shadow-xl)
- Button interactions: Built-in states only, no custom animations
- Loading states: Simple spinner (indigo color)

## Responsive Behavior
- Mobile-first: Stack all multi-column layouts on mobile
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Navigation: Full navbar on desktop, hamburger + drawer on mobile
- Dashboard: Sidebar slides over on mobile, fixed on desktop
- Forms: Full width on mobile, max-w-md centered on desktop
- Tables: Transform to stacked cards on mobile

## Gradient Applications
- Primary gradient: `from-indigo-600 via-violet-600 to-teal-600`
- Text gradient: `bg-gradient-to-r bg-clip-text text-transparent`
- Background accents: Low opacity gradients on section backgrounds
- Button gradients: Full saturation for CTAs