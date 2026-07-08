# ShopByAge Specification

## Overview
- **Target file:** `src/components/ShopByAge.tsx`
- **Position:** Section 3 — immediately below the hero carousel
- **Interaction model:** Static cards (hover scale), click navigates to filtered product page
- **Background:** `rgb(255, 238, 174)` [EB yellow] — same as page background, seamless

## Visual Design
- Centered heading: "YOUR LITTLE ONE" (watermark style behind heading) + "Shop by Age" (main heading)
- Row of 5 circular age category cards
- Each card: circle image + label beneath

## DOM Structure
```tsx
<section class="py-16 lg:py-24 bg-[rgb(255,238,174)]">
  <div class="container mx-auto px-4">
    {/* Heading area */}
    <div class="text-center mb-12 relative">
      {/* Background watermark text */}
      <span class="absolute inset-0 flex items-center justify-center font-display text-[8rem] text-[rgba(104,48,40,0.06)] uppercase pointer-events-none select-none leading-none">
        YOUR LITTLE ONE
      </span>
      <p class="relative text-sm font-bold uppercase tracking-widest text-[rgb(104,48,40)] mb-2">
        Shop by Age
      </p>
      <h2 class="relative font-heading text-4xl lg:text-5xl text-[rgb(104,48,40)] font-bold">
        Find the perfect food for<br/>your little one
      </h2>
    </div>
    
    {/* Age category cards */}
    <div class="flex flex-wrap justify-center gap-6 lg:gap-10">
      {ageCategories.map((cat) => (
        <a key={cat.label} href={cat.href} class="group flex flex-col items-center gap-3">
          <div class="relative w-32 h-32 lg:w-40 lg:h-40 rounded-full overflow-hidden ring-4 ring-[rgb(104,48,40)] ring-offset-4 ring-offset-[rgb(255,238,174)] transition-transform group-hover:scale-105">
            <Image
              src={cat.icon}
              alt={cat.label}
              fill
              class="object-cover"
            />
          </div>
          <span class="font-bold text-sm text-[rgb(104,48,40)] text-center">
            {cat.label}
          </span>
        </a>
      ))}
    </div>
  </div>
</section>
```

## Age Categories Data
```ts
const ageCategories = [
  { label: "0-3 Months", href: "/products/age/0-3-months",   icon: "/images/age/0-3-months@2x.jpg" },
  { label: "4-6 Months", href: "/products/age/4-6-months",   icon: "/images/age/4-6-months@2x.jpg" },
  { label: "6-9 Months", href: "/products/age/6-9-months",   icon: "/images/age/6-9-months@2x.jpg" },
  { label: "9-12 Months",href: "/products/age/9-12-months",  icon: "/images/age/9-12-months@2x.jpg" },
  { label: "1-3 Years",  href: "/products/age/1-3-years",    icon: "/images/age/1-3-years@2x.jpg" },
  { label: "4+ Years",   href: "/products/age/4-plus-years", icon: "/images/age/4-plus-years@2x.jpg" },
];
```

Note: The 4+ years image may be missing from local assets (download script 404'd). Use a placeholder or a relative image if the download failed.

## Computed Styles

### Section background
- background-color: rgb(255, 238, 174) [same as page bg — no visible boundary]

### Section padding
- padding-top: 4rem (64px) desktop, 2.5rem mobile
- padding-bottom: 4rem desktop

### Heading
- font-family: ruddy, sans-serif
- font-size: 2.25rem–3rem (36px–48px)
- font-weight: bold
- color: rgb(104, 48, 40)

### "YOUR LITTLE ONE" watermark
- font-family: "Food Truck", sans-serif
- font-size: ~8–10rem
- color: rgba(104, 48, 40, 0.05) — very faint
- position: absolute behind headings
- text-transform: uppercase
- pointer-events: none; user-select: none

### Age card circles
- width: 128px (mobile), 160px (desktop)
- height: 128px (mobile), 160px (desktop)
- border-radius: 50%
- overflow: hidden
- border: 3px solid rgb(104, 48, 40) [dark brown ring]
- ring offset: 4px in EB yellow

### Hover state
- transform: scale(1.05)
- transition: 0.3s

### Card label
- font-family: ff-ernestine-pro, sans-serif
- font-size: 14px
- font-weight: bold
- color: rgb(104, 48, 40)
- text-align: center

## Assets
- `/images/age/0-3-months@2x.jpg` — baby face/product image for 0–3 month category
- `/images/age/4-6-months@2x.jpg`
- `/images/age/6-9-months@2x.jpg`
- `/images/age/9-12-months@2x.jpg`
- `/images/age/1-3-years@2x.jpg`
- `/images/age/4-plus-years@2x.jpg` (may be missing — use fallback)

## Responsive Behavior
- **Desktop (1440px):** 6 cards in a single row
- **Mobile (390px):** 3 cards per row × 2 rows, or 2 per row × 3 rows
- **Breakpoint:** sm/md for the grid wrap
