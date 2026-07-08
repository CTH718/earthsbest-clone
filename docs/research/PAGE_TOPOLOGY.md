# Page Topology — earthsbest.com

## Overview
- Page height: ~8718px (desktop 1440px)
- Overall layout: single-column scroll, no scroll container, standard block flow
- Z-index layers: Header (z-30) fixed on top of everything
- Background default: `rgb(255, 238, 174)` (light yellow, `bg-yellow-200`)
- No smooth scroll library (no Lenis, no Locomotive)
- Primary font: ff-ernestine-pro (Typekit). H1: "Food Truck" (self-hosted). H2: ruddy (Typekit).

## Sections (top to bottom)

### 1. SiteHeader — sticky overlay
- **Position:** `position: sticky; top: 0; z-index: 30`
- **Height:** 137px (desktop)
- **Bg at scroll=0:** `rgb(255, 238, 174)` (matches page bg)
- **Bg when scrolled:** `rgba(0, 0, 0, 0)` (transparent — class `-out` added)
- **Transition:** `0.5s cubic-bezier(0.4, 0, 0.2, 1)` on bg, box-shadow
- **Interaction model:** scroll-driven (becomes transparent when user scrolls into hero)
- **Contents:** Earth's Best logo (top-left), nav links center, search icon + "Join the Earth's Besties™ Family" button (top-right)

### 2. HeroCarousel — flow content
- **Top:** 137px | **Height:** 922px
- **Bg:** `rgb(255, 238, 174)` (light yellow)
- **Interaction model:** click-driven (Splide fade carousel, 2 slides)
- **Slides:** 2 (auto-advances? — check)
- **Slide 1:** "NEW Big Kid Snacks" — screenshot product image right side
- **Slide 2:** "New grips on the block!" — product composite image (crab, panda, monkey, finger foods)
- **Nav:** Yellow circle prev/next arrows (top-left of section)
- **Eyebrow text above h1**

### 3. ShopByAge — flow content
- **Top:** 1059px | **Height:** ~850px
- **Bg:** transparent (inherits page yellow)
- **Interaction model:** static + hover (cards link to age pages)
- **Contents:** Large "YOUR LITTLE ONE" watermark text (white, decorative), 10 age category cards in 5-col grid
- **Cards:** NEWBORN, 4+, 6+, 7+, 8+, 9+, 10+, 12+, 24+ months, 4+ Years
- **Card style:** White bg, rounded-3xl, illustration image + label text

### 4. WaveSeparator1 — flow content
- **Top:** 1910px | **Height:** 75px
- **Bg:** transparent | **SVG color:** `rgb(255, 238, 174)` (yellow, `text-yellow-200`)
- Transitions from yellow body to peach/cream background below

### 5. ShopByCategory — flow content
- **Top:** ~1985px | **Height:** ~1000px
- **Bg:** `rgb(253, 246, 241)` (cream/light peach, `bg-orange-50`)
- **Interaction model:** static + hover
- **Contents:** 6 circular photo cards in 3-col grid (2 rows)
- **Categories:** Organic Formula, Baby Food, Toddler Snacks, Toddler Frozen Food, Wellbeing, Sesame Street
- **Card style:** Circular image, category name below in Food Truck font

### 6. WaveSeparator2 — flow content
- **Top:** 2912px | **Height:** 75px
- **Bg:** transparent | **SVG color:** `rgb(252, 236, 227)` (peach, `text-orange-100`)
- Transitions from cream to food philosophy background

### 7. FoodPhilosophy — flow content
- **Top:** 2987px | **Height:** 776px
- **Bg:** transparent (pseudo-element `before:` provides peach top band)
- **Interaction model:** static
- **Contents:** Large "FOOD PHILOSOPHY" watermark (white), 4 pill badges with fruit emoji icons
- **Pills:** "No artificial flavors" (yellow bg), "Non-GMO" (pink bg), "Organic ingredients" (blue bg), "Organic farming practices" (green bg)
- **Small doodle SVGs scattered on bg**

### 8. ProductCarousel — flow content
- **Top:** 3763px | **Height:** 571px
- **Bg:** `rgb(253, 246, 241)` (cream, `bg-orange-50`)
- **Interaction model:** click-driven (Splide slider)
- **Contents:** Left: heading "Yummy baby + toddler food to try", description, prev/next arrows. Right: circular product cards with image + name + star rating
- **"WHY EARTH'S BEST" pill button above heading**

### 9. StartingSolids — flow content
- **Top:** 4334px | **Height:** 627px
- **Bg:** `rgb(222, 171, 216)` (lavender/mauve, `bg-purple-200`)
- **Interaction model:** static
- **Contents:** "START YOUR JOURNEY TO SOLIDS" heading (dark text), description, "READY TO START SOLIDS?" button (dark pill outline), product images (pouches + formula), fruit illustrations

### 10. RecipesSection — flow content
- **Top:** 4961px | **Height:** ~700px
- **Bg:** transparent (white/cream)
- **Interaction model:** click-driven (accordion expand on recipe cards)
- **Contents:** "SIMPLE" large watermark heading, recipe accordion cards (yellow pill), right side pink lunchbox photo, "SEE ALL RECIPES" yellow button with eye emoji

### 11. ParentingTips — flow content
- **Top:** ~5600px | **Height:** ~800px
- **Bg:** transparent
- **Interaction model:** click-driven (accordion) + static article cards
- **Contents:** "Parenting tips, meal plans + more" heading, "FIND TIPS AND GUIDES" button, 3 article image thumbnails, accordion cards for articles

### 12. MarqueeTicker — flow content
- **Top:** ~6200px | **Height:** ~75px
- **Bg:** orange wavy band (SVG scallop top+bottom edge, `bg-orange-100` = `rgb(252, 236, 227)`)
- **Interaction model:** time-driven (infinite CSS scroll animation)
- **Contents:** "yummy + nutritious food for little ones" repeated, with blueberry + broccoli emoji icons

### 13. ReviewsSection — flow content
- **Top:** ~6400px | **Height:** ~700px
- **Bg:** transparent (cream)
- **Interaction model:** click-driven (Splide carousel for reviews)
- **Contents:** "REVIEWS FROM THE HIGHCHAIR" heading (Food Truck), review text, star rating, reviewer name, 3-column photo grid, "Share the love" + social icons (Instagram, Facebook)

### 14. JoinFamily — flow content
- **Top:** ~7100px | **Height:** ~550px
- **Bg:** transparent (section), inner card: `rgb(18, 75, 138)` (navy, `bg-blue-900`)
- **Interaction model:** static
- **Contents:** Navy rounded rectangle card, "JOIN THE FAMILY!" teal/cyan heading, description, "JOIN TODAY 🚀" yellow button, envelope illustration, rocket illustration, doodle SVGs (stars, waves, waving hand)

### 15. SiteFooter — flow content
- **Top:** ~7800px | **Height:** ~600px
- **Bg:** `rgb(245, 199, 25)` (gold/mustard yellow)
- **Interaction model:** static
- **Contents:** Farm SVG illustration (waves with windmill, tractor, trees, fence), Earth's Best logo, tagline, Instagram + Facebook icons, copyright, Support column (Contact, FAQs, Our Standards), Legals column (5 links), fine print at bottom

## Z-index Stack
- `z-30` — SiteHeader (sticky)
- `z-10` — modal overlay (off-screen when not active)
- All sections — natural stacking order

## Key CSS Classes Used on Real Site
- `bg-yellow-200` = `rgb(255, 238, 174)` 
- `bg-orange-50` = `rgb(253, 246, 241)`
- `bg-orange-100` = `rgb(252, 236, 227)`
- `bg-purple-200` = `rgb(222, 171, 216)`
- `bg-blue-900` = `rgb(18, 75, 138)`
- `text-brown` / primary color = `rgb(104, 48, 40)` → footer gold: `rgb(245, 199, 25)`
