# StartingSolids Specification

## Overview
- **Target file:** `src/components/StartingSolids.tsx`
- **Position:** Section 7 — after ProductCarousel
- **Background:** `rgb(222, 171, 216)` [purple/lavender]
- **Interaction model:** Static content — two side-by-side content areas

## Visual Design
- Split layout: text/CTA on left, product images stacked on right
- Heading: "Starting Solids" in Food Truck display font
- Subheading + description text
- Two CTA buttons: "Learn More" (outline) and "Shop" (brown filled)
- Right side: stacked/overlapping baby food product images

## DOM Structure
```tsx
<section class="bg-[rgb(222,171,216)] py-16 lg:py-24 relative overflow-hidden">
  <div class="container mx-auto px-4">
    <div class="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
      
      {/* Left: Text content */}
      <div class="lg:w-1/2 text-center lg:text-left">
        <p class="text-sm font-bold uppercase tracking-widest text-[rgb(104,48,40)] mb-2">
          Feeding Guide
        </p>
        <h2 class="font-display text-5xl lg:text-7xl text-[rgb(104,48,40)] mb-4 uppercase">
          Starting Solids
        </h2>
        <p class="font-heading text-xl lg:text-2xl text-[rgb(104,48,40)] font-bold mb-4">
          Everything you need to know about introducing foods
        </p>
        <p class="text-base text-[rgb(104,48,40)] mb-8 max-w-md">
          Introducing solids can feel overwhelming. We're here to help every step of the way — 
          from first purees to finger foods and beyond.
        </p>
        
        {/* CTA buttons */}
        <div class="flex flex-wrap gap-4 justify-center lg:justify-start">
          <a href="/starting-solids" class="btn -outline">
            <span>Learn More</span>
          </a>
          <a href="/products" class="btn -brown">
            <span>Shop</span>
          </a>
        </div>
      </div>
      
      {/* Right: Product image composition */}
      <div class="lg:w-1/2 relative h-[400px] lg:h-[500px]">
        {/* Multiple overlapping product images */}
        <Image
          src="/images/starting-solids/products-stacked.png"
          alt="Earth's Best starting solids products"
          fill
          class="object-contain"
        />
      </div>
    </div>
  </div>
</section>
```

## Computed Styles

### Section background
- background-color: rgb(222, 171, 216) [purple/lavender]

### Heading ("Starting Solids")
- font-family: "Food Truck", sans-serif (display font)
- font-size: 4–6rem desktop (very large)
- color: rgb(104, 48, 40)
- text-transform: uppercase

### Subheading
- font-family: ruddy, sans-serif
- font-size: 1.25–1.5rem
- font-weight: bold
- color: rgb(104, 48, 40)

### Body text
- font-family: ff-ernestine-pro, sans-serif
- font-size: 16px
- color: rgb(104, 48, 40)

### CTA buttons
- "Learn More": `.btn.-outline` — transparent bg, brown border and text
- "Shop": `.btn.-brown` — dark brown bg, cream text

### Outline button (.-outline)
- background-color: transparent
- border: 2px solid rgb(104, 48, 40)
- color: rgb(104, 48, 40)
- border-radius: 624.938rem (pill)

## Assets
- `/images/starting-solids/products-stacked.png` — composition of baby food products
- Check `public/images/` for available images; the actual filename from the live site may differ
- Look for images containing "starting-solids" or "solids" in the filename

## Responsive Behavior
- **Desktop (1440px):** Side by side — text left (1/2), images right (1/2)
- **Mobile (390px):** Stacked — text top, images below
- **Breakpoint:** lg (1024px)

## Notes
- The `-outline` button variant is already defined in `globals.css`
- The purple background creates visual section separation without needing a wave separator
