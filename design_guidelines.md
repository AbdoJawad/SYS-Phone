# SYS-PHONE Design Guidelines

## Design Approach: E-Commerce Excellence

**Selected Approach**: Reference-Based (E-Commerce Category)

Drawing inspiration from Back Market's refurbished electronics aesthetic, iFixit's technical trustworthiness, Apple's premium presentation, and Amazon's comprehensive functionality. The design prioritizes trust-building, product clarity, and professional polish to compete with global leaders.

**Core Principles**:
- Trust Through Transparency: Clear product conditions, detailed specifications, quality guarantees
- Premium Yet Accessible: Professional aesthetics without intimidation
- Information Clarity: Dense technical data presented elegantly
- Conversion Optimization: Seamless path from browsing to purchase

---

## Color Palette

### Light Mode
- **Primary Brand**: 16 85% 45% (Deep Blue - professional, trustworthy)
- **Primary Hover**: 16 85% 38%
- **Secondary**: 210 15% 25% (Charcoal - technical sophistication)
- **Accent**: 142 76% 36% (Success Green - availability, positive actions)
- **Background**: 0 0% 98% (Off-white)
- **Surface**: 0 0% 100% (Pure white cards)
- **Border**: 220 13% 91%
- **Text Primary**: 220 15% 20%
- **Text Secondary**: 220 9% 46%

### Dark Mode
- **Primary Brand**: 16 85% 55% (Brighter blue for contrast)
- **Primary Hover**: 16 85% 48%
- **Secondary**: 210 20% 85%
- **Accent**: 142 70% 45%
- **Background**: 220 15% 12% (Deep charcoal)
- **Surface**: 220 13% 16% (Elevated cards)
- **Border**: 220 13% 22%
- **Text Primary**: 210 15% 95%
- **Text Secondary**: 220 9% 65%

### Status Colors
- **Warning**: 38 92% 50% (Amber for limited stock)
- **Error**: 0 84% 60% (Red for errors)
- **Info**: 199 89% 48% (Cyan for information)

---

## Typography

**Font Stack**:
- **Primary**: 'Inter' (Google Fonts) - Clean, modern, excellent readability
- **Headings**: 'Inter' (600-700 weight) - Bold, authoritative
- **Mono**: 'JetBrains Mono' (specs, SKUs) - Technical precision

**Scale**:
- **Display**: text-5xl md:text-6xl (hero headlines)
- **H1**: text-3xl md:text-4xl font-bold
- **H2**: text-2xl md:text-3xl font-semibold
- **H3**: text-xl md:text-2xl font-semibold
- **H4**: text-lg md:text-xl font-medium
- **Body**: text-base (16px)
- **Small**: text-sm (14px)
- **Tiny**: text-xs (12px) - metadata, labels

---

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24 for consistent rhythm

**Container Strategy**:
- **Max Width**: max-w-7xl (1280px) for main content
- **Product Grids**: max-w-screen-2xl (1536px) for maximum product visibility
- **Text Content**: max-w-4xl for readability
- **Section Padding**: py-12 md:py-16 lg:py-20

**Grid Systems**:
- **Product Catalog**: grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6
- **Feature Cards**: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8
- **Repair Services**: grid-cols-1 md:grid-cols-2 gap-8
- **Specifications**: grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4

---

## Component Library

### Navigation
- **Header**: Sticky header with mega-menu dropdowns, search bar prominence, cart counter badge
- **Mega Menu**: Multi-column category navigation with product previews and featured items
- **Mobile Nav**: Full-screen overlay with search-first approach, category accordion

### Product Cards
- **Image**: Aspect ratio 4:3, hover zoom effect, condition badge overlay
- **Content**: Brand + model name, price (original + discounted), rating stars, stock status
- **Actions**: Quick add to cart, wishlist heart icon, compare checkbox
- **Hover State**: Lift shadow (shadow-lg to shadow-xl), reveal secondary image

### Product Detail
- **Gallery**: Main image with 4-6 thumbnail navigation, 360° view icon, zoom on click
- **Info Panel**: Sticky sidebar with price, condition grade, warranty badge, stock indicator
- **Specifications**: Collapsible accordion with icon-based categories
- **Trust Elements**: Verified badge, return policy, secure payment icons

### Forms & Inputs
- **Text Fields**: Floating labels, clear error states with red border and helper text
- **Dropdowns**: Native select styled with custom arrow, searchable for long lists
- **Buttons**: Primary (solid bg), Secondary (outline), Ghost (text only)
- **Checkboxes/Radio**: Custom styled with smooth transitions

### Shopping Cart
- **Mini Cart**: Slide-in panel from right, product thumbnails, quick quantity adjust
- **Full Cart**: Table layout on desktop, card layout on mobile, sticky checkout summary
- **Empty State**: Illustration with suggested products

### Repair Booking
- **Diagnostic Flow**: Step-by-step wizard with progress indicator, visual device selector
- **Appointment Picker**: Calendar with available time slots, location map integration
- **Status Tracker**: Timeline view with photo updates, notification preferences

### Trust Indicators
- **Badges**: Verified seller, warranty included, certified refurbished, tested quality
- **Certifications**: ISO logos, payment security icons, satisfaction guarantee
- **Social Proof**: Customer review stars, total sold count, trust score

---

## Images

### Hero Section
**Large Hero Image**: YES - Full-width hero showcasing premium devices in technical/lifestyle setting
- **Image Description**: Professional product photography of latest smartphones/laptops arranged artistically on dark surface with dramatic lighting, emphasizing quality and precision
- **Placement**: Above-the-fold, 60vh on mobile, 70vh on desktop
- **Treatment**: Subtle gradient overlay (dark at bottom) for text contrast, parallax scroll effect

### Product Images
- **Catalog**: High-quality product shots on pure white/transparent background
- **Detail Pages**: Multiple angles, close-ups of condition details, lifestyle context shots
- **Repair Services**: Before/after photos, technician workspace, quality inspection images

### Category Banners
- **Category Pages**: Device-specific hero images (e.g., iPhone lineup for smartphones category)
- **Placement**: Top of category pages, 40vh height
- **Treatment**: Brand color overlay at 20% opacity

### Trust Building
- **Workshop Photos**: Clean, professional repair facility images
- **Team Photos**: Technician expertise and professionalism
- **Quality Control**: Inspection and testing process documentation

---

## Animations (Minimal, Strategic)

- **Page Transitions**: Subtle fade-in for route changes (200ms)
- **Product Hover**: Transform scale(1.02) with shadow increase (150ms ease-out)
- **Add to Cart**: Quick scale pulse on button, cart icon bounce (300ms)
- **Form Validation**: Shake animation for errors (400ms)
- **Loading**: Skeleton screens instead of spinners
- **Scroll Reveals**: Fade-in-up for section content (stagger 100ms)

---

## Key Page Layouts

### Homepage
1. **Hero**: Full-width with CTA overlay, featured device imagery
2. **Category Grid**: 4-column quick access to main categories
3. **Featured Products**: Horizontal scroll carousel with "Shop Now" cards
4. **Repair Services**: 2-column split with service highlights + booking CTA
5. **Trust Section**: 4-column stats (devices repaired, satisfied customers, warranty months, response time)
6. **Testimonials**: 3-column review cards with customer photos
7. **Newsletter**: Email capture with exclusive offers promise

### Product Listing
- **Sidebar Filters**: Sticky on desktop, slide-out on mobile (brand, price, condition, specs)
- **Toolbar**: Sort dropdown, view toggle (grid/list), results count
- **Product Grid**: 4-column with infinite scroll pagination
- **Quick View**: Modal for rapid product preview without navigation

### Product Detail
- **Two-Column Layout**: 60% gallery, 40% purchase panel
- **Tabbed Content**: Specifications, warranty, reviews, Q&A
- **Related Products**: "You May Also Like" carousel
- **Recently Viewed**: Persistent bottom bar with quick navigation

### Repair Booking
- **Multi-Step Form**: Visual progress bar, back/next navigation
- **Device Selector**: Visual grid of device types with search
- **Issue Selection**: Checkbox grid with images and descriptions
- **Summary Preview**: Sticky sidebar with real-time cost calculation

---

## Responsive Breakpoints

- **Mobile**: < 640px (single column, bottom nav)
- **Tablet**: 640px - 1024px (2-3 columns, hamburger menu)
- **Desktop**: > 1024px (full layout, mega menus)
- **Large**: > 1536px (max content width, extra whitespace)