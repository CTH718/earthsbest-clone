# FoodPhilosophy Specification

## Overview
- **Target file:** `src/components/FoodPhilosophy.tsx`
- **Position:** Section 5 — after ShopByCategory + MarqueeTicker
- **Background:** `rgb(252, 236, 227)` [peach]
- **Interaction model:** Static content with colorful pill tags

## Visual Design
- Centered heading: "Our Food Philosophy"
- Subheading paragraph about organic ingredients
- 3–4 colorful pill tags (Non-GMO, Organic farming, Organic ingredients, etc.)
- Product image composition (stacked product pouches/jars)
- CTA button linking to "Our Standards"

## DOM Structure
```tsx
<section class="bg-[rgb(252,236,227)] py-16 lg:py-24">
  <div class="container mx-auto px-4">
    <div class="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
      
      {/* Left: Text content */}
      <div class="lg:w-1/2 text-center lg:text-left">
        <p class="text-sm font-bold uppercase tracking-widest text-[rgb(104,48,40)] mb-2">
          What We Believe
        </p>
        <h2 class="font-heading text-4xl lg:text-5xl font-bold text-[rgb(104,48,40)] mb-6">
          Our Food Philosophy
        </h2>
        <p class="text-base lg:text-lg text-[rgb(104,48,40)] mb-8 max-w-lg">
          We believe every little one deserves the very best start in life. That's why every 
          Earth's Best® product is made with simple, quality organic ingredients you can trust.
        </p>
        
        {/* Philosophy pills */}
        <div class="flex flex-wrap gap-3 justify-center lg:justify-start mb-8">
          {pills.map((pill) => (
            <span key={pill.text} class={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-bold text-sm ${pill.bg} text-[rgb(104,48,40)]`}>
              <span>{pill.icon}</span>
              <span>{pill.text}</span>
            </span>
          ))}
        </div>
        
        <a href="/our-standards" class="btn -brown">
          <span>Our Standards</span>
        </a>
      </div>
      
      {/* Right: Product image stack */}
      <div class="lg:w-1/2 relative flex justify-center">
        <Image
          src="/images/philosophy/product-stack.png"
          alt="Earth's Best organic products"
          width={500}
          height={500}
          class="object-contain"
        />
      </div>
    </div>
  </div>
</section>
```

## Pills Data
```ts
const pills = [
  { text: "Non-GMO",           icon: "🌿", bg: "bg-[rgb(254,205,211)]" },   // pink
  { text: "Organic Farming",   icon: "🌱", bg: "bg-[rgb(219,239,254)]" },   // light blue
  { text: "Organic Ingredients", icon: "✓", bg: "bg-[rgb(212,239,216)]" },  // light green
  { text: "No Artificial Flavors", icon: "🍎", bg: "bg-[rgb(254,243,199)]" }, // pale yellow
];
```

Note: pill background colors are from the brand tokens:
- `--color-eb-pink: rgb(254, 205, 211)` [Non-GMO pill]
- `--color-eb-blue-light: rgb(219, 239, 254)` [Organic farming pill]
- `--color-eb-green-light: rgb(212, 239, 216)` [Organic ingredients pill]

## Computed Styles

### Section background
- background-color: rgb(252, 236, 227) [peach]

### Heading
- font-family: ruddy, sans-serif
- font-size: 2.5rem–3.5rem
- font-weight: bold
- color: rgb(104, 48, 40)

### Body text
- font-family: ff-ernestine-pro, sans-serif
- font-size: 16–18px
- color: rgb(104, 48, 40)
- line-height: 1.6

### Pill tags
- display: inline-flex; align-items: center; gap: 0.5rem
- padding: 0.5rem 1rem
- border-radius: 999px (fully rounded)
- font-weight: bold; font-size: 14px
- color: rgb(104, 48, 40)
- background: varies by pill (see pills data above)

### CTA button
- `.btn.-brown` from globals.css

## Wave Above Section
Place `<WaveSeparator className="text-[rgb(252,236,227)] w-full" />` ABOVE the MarqueeTicker (which precedes this section).
Actually, the wave goes directly into FoodPhilosophy — check if MarqueeTicker has its own wave shapes or if WaveSeparator is used.

## Responsive Behavior
- **Desktop (1440px):** Side by side: text left, products right
- **Mobile (390px):** Stacked vertically: text on top, image below
- **Breakpoint:** lg (1024px)
