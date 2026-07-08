# JoinFamily Specification

## Overview
- **Target file:** `src/components/JoinFamily.tsx`
- **Position:** Section 12 — after ReviewsSection
- **Background:** Page background is EB yellow `rgb(255,238,174)`; the card itself is navy blue
- **Interaction model:** Static CTA card

## Visual Design
- Large rounded card (max-width ~900px, centered on page)
- Card background: `rgb(18, 75, 138)` [navy blue]
- Teal/cyan heading text
- White body text
- Gold CTA button ("Join the Family")
- Decorative illustrations: envelope (left) + rocket (right)
- Subtext below heading in white

## DOM Structure
```tsx
<section class="bg-[rgb(255,238,174)] py-16 lg:py-24">
  <div class="container mx-auto px-4">
    {/* Navy card */}
    <div class="relative mx-auto max-w-4xl rounded-3xl bg-[rgb(18,75,138)] px-8 py-16 lg:px-24 lg:py-20 overflow-hidden text-center">
      
      {/* Decorative: envelope illustration left */}
      <div class="absolute left-8 bottom-8 w-24 lg:w-32 opacity-80">
        <Image src="/images/illustrations/envelope.png" alt="" width={128} height={128} class="object-contain" />
      </div>
      
      {/* Decorative: rocket illustration right */}
      <div class="absolute right-8 bottom-8 w-24 lg:w-32 opacity-80">
        <Image src="/images/illustrations/rocket.png" alt="" width={128} height={128} class="object-contain" />
      </div>
      
      {/* Content */}
      <div class="relative z-10">
        <h2 class="font-heading text-4xl lg:text-5xl font-bold text-[rgb(62,183,185)] mb-4">
          Join Our Family
        </h2>
        <p class="text-white text-lg mb-8 max-w-lg mx-auto">
          Get exclusive recipes, helpful parenting tips, and special offers delivered straight to your inbox.
        </p>
        <a href="https://besties.earthsbest.com/public/signup" target="_blank" class="btn -yellow">
          <span>Join the Earth's Besties™ Family</span>
        </a>
      </div>
    </div>
  </div>
</section>
```

## Computed Styles

### Card (navy)
- background-color: rgb(18, 75, 138) [navy blue]
- border-radius: 1.5rem (24px)
- padding: 4rem 6rem (desktop), 3rem 2rem (mobile)
- overflow: hidden
- max-width: ~900px
- margin: 0 auto

### Heading
- font-family: ruddy, sans-serif
- font-size: 2.5rem–3.5rem
- font-weight: bold
- color: rgb(62, 183, 185) [teal/cyan]

### Body text
- color: white (rgb(255, 255, 255))
- font-size: 18px
- max-width: ~480px

### CTA button
- `.btn.-yellow`: gold background `rgb(245,199,25)`, brown text `rgb(104,48,40)`

### Decorative illustrations
- Position: absolute, bottom corners of card
- Envelope: bottom-left
- Rocket: bottom-right
- Opacity: ~0.8
- Size: 128px × 128px

## Assets
- `/images/illustrations/envelope.png` — decorative envelope illustration
- `/images/illustrations/rocket.png` — decorative rocket/spaceship illustration
- Check if these exist in `public/images/` from download script
- If not available, use emoji text substitutes (✉️ 🚀) or simple SVG icons

## Text Content (verbatim)
- Heading: "Join the Earth's Besties™ Family" or "Join Our Family"
- Subtext: "Get exclusive recipes, helpful parenting tips, and special offers..."
- Button: "Join the Earth's Besties™ Family"

## Responsive Behavior
- **Desktop (1440px):** Max-width card centered with decorative illustrations visible
- **Mobile (390px):** Card full-width, illustrations may hide or scale down
- **Breakpoint:** lg (1024px)
