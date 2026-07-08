# SiteHeader Specification

## Overview
- **Target file:** `src/components/SiteHeader.tsx`
- **Screenshot:** `docs/design-references/` (top of page)
- **Interaction model:** scroll-driven (transparent on scroll) + click-driven (dropdowns)

## DOM Structure
```
<header class="site-header sticky top-0 z-[30] transition duration-500 bg-yellow-200">
  <div class="overflow-hidden relative lg:overflow-visible">
    <div class="lg:container">
      <div class="lg:relative lg:pb-[18px]">
        <div class="flex justify-between items-center px-4 py-2 lg:items-start">
          <!-- Logo (left) -->
          <a href="/">
            <EarthsBestLogo class="w-[60px] lg:w-[127px]" />
          </a>
          <!-- Right cluster: search + besties btn + mobile hamburger -->
          <div class="flex flex-col items-end justify-end w-[100px] lg:w-auto lg:justify-between lg:pt-...">
            <!-- Top row: Besties CTA + Search -->
            <div class="flex items-center space-x-4 lg:mb-6">
              <!-- Search button -->
              <button class="text-gray-600 hover:text-gray-800">
                <SearchIcon class="w-[30px]" />
              </button>
              <!-- Besties CTA button (desktop only) -->
              <a href="https://besties.earthsbest.com/public/signup" target="_blank" class="hidden lg:block">
                <span class="btn -brown -flusht font-ruddy normal-case font-bold text-xs">
                  <span>Join the Earth's Besties™ Family</span>
                  <span><SmileyIcon /></span>  {/* 44x31 SVG with two smiley faces */}
                </span>
              </a>
            </div>
            <!-- Mobile hamburger (3 lines) -->
            <button class="lg:hidden">
              <span class="line-first w-[14px] h-[3px] -ml-[8px] bg-orange-900 rounded-full" />
              <span class="line-second w-[22px] h-[3px] bg-orange-900 rounded-full" />
              <span class="line-third w-[22px] h-[3px] bg-orange-900 rounded-full" />
            </button>
          </div>
        </div>
        <!-- Navigation (desktop: horizontal below; mobile: hidden) -->
        <nav class="container font-bold leading-[1.2] text-[13px] lg:no-container lg:px-0 lg:block lg:absolute lg:bottom-0 lg:inset-x-0 lg:pb-[18px]">
          <ul class="flex gap-x-6 lg:gap-x-8 lg:justify-center">
            <li>Products <ChevronIcon class="w-[10px] lg:w-[12px]" /></li>  {/* dropdown */}
            <li>Good Food Made Fun™</li>
            <li>Starting Solids <ChevronIcon /></li>  {/* dropdown */}
            <li>Recipes</li>
            <li>Helpful Stuff</li>
            <li>Why Earth's Best™</li>
            <li>Our Standards</li>
          </ul>
        </nav>
      </div>
    </div>
  </div>
</header>
```

## Computed Styles

### Header element
- position: sticky
- top: 0
- z-index: 30
- height: 137px (desktop)
- background-color at scroll=0: rgb(255, 238, 174)
- transition: background-color 0.5s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.5s ...
- overflow: hidden (but lg:overflow-visible)

### Logo
- width: 60px (mobile), 127px (desktop)

### Nav links
- font-family: ff-ernestine-pro, sans-serif
- font-size: 13px
- font-weight: bold
- color: rgb(104, 48, 40)
- text-transform: none (normal case)

### Besties CTA span (.btn.-brown.-flusht)
- `.btn` base: display:inline-flex; align-items:center; gap:1rem; padding:0.625rem 1.5rem 0.625rem 1.875rem; font-family:"Food Truck"; font-size:1.5rem; text-transform:uppercase
- `.btn.-brown`: color: rgb(253, 246, 241) [cream/white]
- `.btn.-brown::after`: background-color: rgb(104, 48, 40) [dark brown]
- `.btn.-flusht::before/after`: border-radius: 0 0 1.5rem 1.5rem (top corners flat, flush to top edge)
- Font override (font-ruddy class): font-family: ruddy, sans-serif; normal-case; font-bold; text-xs → 12px
- Smiley SVG: width=44, height=31

### Search button
- color: text-gray-600 (rgb(75,85,99))
- hover: text-gray-800 (rgb(31,41,55))

## States & Behaviors

### Scroll-triggered transparency
- **Trigger:** JS adds class `-out` to `.site-header` when `window.scrollY > ~50px`
- **State A (scroll=0):** background-color: rgb(255, 238, 174)
- **State B (scrolled):** background-color: rgba(0, 0, 0, 0) [transparent]
- **Transition:** 0.5s cubic-bezier(0.4, 0, 0.2, 1)
- **Implementation:** `useEffect` + scroll event listener

### Nav dropdown hover (Products, Starting Solids)
- Show submenu on hover or click
- Chevron rotates 180° when open

## Text Content (verbatim)
- Nav: Products | Good Food Made Fun™ | Starting Solids | Recipes | Helpful Stuff | Why Earth's Best™ | Our Standards
- CTA: Join the Earth's Besties™ Family

## Assets
- Logo: `public/images/logo.svg` via `<Image>` or inline SVG
- Icons: SearchIcon, ChevronIcon, SmileyIcon from icons.tsx

## Responsive Behavior
- **Desktop (1440px):** Logo left (127px wide), nav links centered horizontally, search+besties CTA right
- **Mobile (390px):** Logo left (60px), hamburger menu right (nav hidden), no besties CTA
- **Breakpoint:** lg (~1024px)

## Implementation Notes
- Use `"use client"` for scroll listener
- Add scroll listener: `window.addEventListener('scroll', () => setScrolled(window.scrollY > 50))`
- Apply `bg-transparent` when scrolled, `bg-[rgb(255,238,174)]` at top
- The `-flusht` Besties button bleeds to the top of the header container (positioned so top corners are flat against header top)
- Nav links at bottom of header (absolute positioned at `bottom-0`)
