# Behaviors — earthsbest.com

## Global Behaviors

### No smooth scroll library
- Standard browser scroll (no Lenis, Locomotive Scroll, or similar detected)
- No `.lenis` or `.locomotive-scroll` classes present

### Sticky Header with scroll-triggered transparency
- **Trigger:** When user scrolls past ~50-100px, class `-out` is added to `header.site-header`
- **State A (at scroll=0):** `background-color: rgb(255, 238, 174)` (yellow)
- **State B (scrolled):** `background-color: rgba(0, 0, 0, 0)` (fully transparent)
- **Transition:** `all 0.5s cubic-bezier(0.4, 0, 0.2, 1)` (Tailwind `transition duration-500`)
- **Implementation:** JS scroll listener adds `-out` class when `window.scrollY > threshold`
- **Effect:** Header "disappears" into the hero's yellow background, then floats transparently over content

## Section Behaviors

### HeroCarousel (Splide fade)
- **Interaction model:** click-driven (prev/next arrow buttons)
- **Library:** Splide.js with fade mode (`splide--fade`)
- **Slides:** 2 total
- **Transition:** fade (opacity crossfade between slides)
- **Nav:** 2 yellow circle buttons (prev `←`, next `→`) positioned top-left of section
- **Auto-advance:** check if autoplay is active (likely yes)
- **Eyebrow text:** appears above h1

### ShopByAge — Age category cards hover
- **Hover:** card lifts/scales slightly (inferred — extract exact values when building)
- **Cards:** 10 items in 5-col × 2-row grid

### ShopByCategory — circular image hover
- **Hover:** image scales up (zoom-in effect on circular clip)
- **Static layout:** 3-col × 2-row grid of circles

### FoodPhilosophy — pill badges
- **Static:** no animation
- **Pills:** each has emoji food icon on left + text. Two pills per row.

### ProductCarousel (Splide slide)
- **Interaction model:** click-driven (prev/next arrows)
- **Library:** Splide.js with slide mode (`splide--slide`)
- **Items:** multiple products, circular card presentation
- **Active card:** slightly larger / highlighted (purple circle bg)

### RecipesSection — recipe accordion
- **Interaction model:** click-driven
- **Toggle:** clicking yellow card expands to show recipe details (+ becomes ×)
- **Transition:** height expansion

### MarqueeTicker — CSS animation
- **Interaction model:** time-driven (continuous CSS scroll)
- **Direction:** left (scrolls right-to-left)
- **Speed:** continuous, no pause
- **Content:** "yummy + nutritious food for little ones 🫐 yummy + nutritious food for little ones 🥦" repeated
- **Container:** orange wavy SVG top+bottom clip, scalloped edges

### ReviewsSection — Splide carousel
- **Interaction model:** click-driven (prev/next circle arrows)
- **Library:** Splide.js
- **Layout:** Left: text+stars+name. Right: 2 col photo grid. Far right: partial next review.
- **"Share the love":** has Instagram + Facebook icons

### Header Nav — dropdown menus
- **"Products" and "Starting Solids"** have dropdown chevrons (click or hover to reveal)
- **Hover:** reveals submenu

## Responsive Behaviors

### Desktop (1440px) — primary target
- SiteHeader: logo left, nav center (horizontal), CTA right
- Hero: text left 40%, image right 60%
- ShopByAge: 5-col grid
- ShopByCategory: 3-col circular grid
- FoodPhilosophy: 2-col pill layout
- ProductCarousel: shows ~3 products
- StartingSolids: text left 40%, products right 60%
- RecipesSection: text left, recipe cards center, image right
- ParentingTips: heading + 3-col article grid
- ReviewsSection: multi-column layout
- Footer: 3-col (logo+social | support | legals)

### Mobile (390px) — check point
- SiteHeader: hamburger menu (hidden nav links)
- Hero: text stacks above image
- ShopByAge: 2-col grid
- ShopByCategory: 2-col circular grid
- FoodPhilosophy: 1-col pills
- Footer: stacks to 1-col

## Colors (computed from getComputedStyle)

| Token | Hex approx | RGB value | Usage |
|-------|-----------|-----------|-------|
| yellow-light | #FFEEAD | rgb(255, 238, 174) | Page bg, hero bg, header bg |
| brown-primary | #682830 | rgb(104, 48, 40) | All text, headings, links |
| cream | #FDF6F1 | rgb(253, 246, 241) | Shop by cat bg, product carousel bg |
| peach | #FCECE3 | rgb(252, 236, 227) | Cards, inner sections, marquee bg |
| yellow-soft | #FFF4C9 | rgb(255, 244, 201) | Recipe button bg, yellow-100 |
| purple-mauve | #DEAD8 | rgb(222, 171, 216) | Start solids section |
| navy | #124B8A | rgb(18, 75, 138) | Join the family card |
| gold | #F5C719 | rgb(245, 199, 25) | Footer bg |
| pink-light | #FECDD3 | rgb(254, 205, 211) | Non-GMO pill bg |
| blue-light | #DBEAFE | rgb(219, 239, 254) | Organic farming pill bg |
| green-light | #D4EFD8 | rgb(212, 239, 216) | Organic ingredients pill bg |

## Fonts

| Font | Usage | Source |
|------|-------|--------|
| "Food Truck" | H1, hero headings, section watermarks | Self-hosted: /dist/fonts/food-truck-signage-regular...woff2 |
| ruddy | H2, section headings ("Yummy baby", "Parenting tips") | Adobe Typekit (vfh4kih) |
| ff-ernestine-pro | Body text, nav links, paragraphs | Adobe Typekit (vfh4kih) |

## SVG Elements
- Farm scene in footer (custom SVG illustration)
- Wave separators between sections (wobbly/scalloped SVG)
- Instagram and Facebook icons in footer
- Doodle icons in "Join the Family" section (stars, squiggles, waving hand)
- Social icons in ReviewsSection

## Assets
- 68 unique images on the page
- All hosted at: https://www.earthsbest.com/uploads/...
- Self-hosted font: https://www.earthsbest.com/dist/fonts/food-truck-signage-regular7305969-webfont.woff2
- Favicons: /apple-touch-icon.png, /favicon-32x32.png, /favicon-16x16.png, /safari-pinned-tab.svg
