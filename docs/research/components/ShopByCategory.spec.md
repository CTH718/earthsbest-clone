# ShopByCategory Specification

## Overview
- **Target file:** `src/components/ShopByCategory.tsx`
- **Position:** Section 4 — after ShopByAge, separated by a wave
- **Background:** `rgb(253, 246, 241)` [cream/off-white]
- **Interaction model:** Static grid of category cards (hover effect)

## DOM Structure
```tsx
<section class="bg-[rgb(253,246,241)] py-16 lg:py-24">
  <div class="container mx-auto px-4">
    {/* Section heading */}
    <div class="text-center mb-12">
      <p class="text-sm font-bold uppercase tracking-widest text-[rgb(104,48,40)] mb-2">
        Explore Our Products
      </p>
      <h2 class="font-heading text-4xl lg:text-5xl font-bold text-[rgb(104,48,40)]">
        Shop by Category
      </h2>
    </div>
    
    {/* Category grid */}
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
      {categories.map((cat) => (
        <a key={cat.label} href={cat.href}
           class="group relative rounded-2xl overflow-hidden aspect-square shadow-sm hover:shadow-md transition-shadow">
          <Image
            src={cat.image}
            alt={cat.label}
            fill
            class="object-cover transition-transform duration-300 group-hover:scale-105"
          />
          {/* Gradient overlay at bottom */}
          <div class="absolute inset-0 bg-gradient-to-t from-[rgba(104,48,40,0.7)] via-transparent to-transparent" />
          {/* Label */}
          <span class="absolute bottom-4 left-4 right-4 text-white font-bold text-sm lg:text-base font-heading">
            {cat.label}
          </span>
        </a>
      ))}
    </div>
  </div>
</section>
```

## Category Data
```ts
const categories = [
  { label: "Infant Formula",    href: "/products/formula",      image: "/images/category/formula.jpg" },
  { label: "Baby Food Purees",  href: "/products/purees",       image: "/images/category/purees.jpg" },
  { label: "Finger Foods",      href: "/products/finger-foods", image: "/images/category/finger-foods.jpg" },
  { label: "Toddler Snacks",    href: "/products/snacks",       image: "/images/category/snacks.jpg" },
  { label: "Cereals & Oatmeal", href: "/products/cereals",      image: "/images/category/cereals.jpg" },
  { label: "Meals & Sides",     href: "/products/meals",        image: "/images/category/meals.jpg" },
  { label: "Beverages",         href: "/products/beverages",    image: "/images/category/beverages.jpg" },
  { label: "Pouches",           href: "/products/pouches",      image: "/images/category/pouches.jpg" },
];
```

Note: Actual categories from earthsbest.com — verify against downloaded images in `/public/images/category/`.

## Computed Styles

### Section background
- background-color: rgb(253, 246, 241) [cream]

### Cards
- border-radius: 1rem (16px)
- overflow: hidden
- aspect-ratio: 1/1 (square)
- box-shadow: subtle (0 1px 3px rgba(0,0,0,0.1))
- hover: scale(1.05) on image inside

### Labels
- position: absolute, bottom of card
- color: white
- font-family: ruddy, sans-serif
- font-weight: bold
- background: gradient overlay behind text

## Wave Above Section
Place `<WaveSeparator className="text-[rgb(253,246,241)] w-full" />` ABOVE this section (pointing down = default direction) to transition from the yellow ShopByAge section.

## Responsive Behavior
- **Desktop (1440px):** 4 columns × 2 rows
- **Mobile (390px):** 2 columns × 4 rows
- **Breakpoint:** lg (1024px)
