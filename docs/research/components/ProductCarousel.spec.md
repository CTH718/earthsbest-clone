# ProductCarousel Specification

## Overview
- **Target file:** `src/components/ProductCarousel.tsx`
- **Position:** Section 6 — after FoodPhilosophy
- **Background:** `rgb(253, 246, 241)` [cream] 
- **Interaction model:** Splide.js sliding carousel (not fade), with navigation arrows
- **Shows:** ~4–5 products visible at once (desktop), 1–2 on mobile

## Visual Design
- Section heading: "Our Favourite Products" or "Best Sellers"
- Horizontal scrolling row of product cards
- Each card: circular product image + product name + "from X" + rating stars + "Shop Now" button
- Navigation arrows (left/right) for manual scroll
- Cards overflow visible so you can see partial next card (overflow: visible on track)

## DOM Structure
```tsx
<section class="bg-[rgb(253,246,241)] py-16 lg:py-24">
  <div class="container mx-auto px-4">
    {/* Section heading */}
    <div class="text-center mb-12">
      <p class="text-sm font-bold uppercase tracking-widest text-[rgb(104,48,40)] mb-2">
        Our Products
      </p>
      <h2 class="font-heading text-4xl lg:text-5xl font-bold text-[rgb(104,48,40)]">
        Best Sellers
      </h2>
    </div>
    
    {/* Splide carousel */}
    <div class="product-carousel">
      <Splide
        options={{
          type: 'slide',
          perPage: 4,
          perMove: 1,
          gap: '1.5rem',
          arrows: true,
          pagination: false,
          breakpoints: {
            1024: { perPage: 3 },
            768: { perPage: 2 },
            480: { perPage: 1.5 },
          },
        }}
      >
        {products.map((product) => (
          <SplideSlide key={product.href}>
            <ProductCard product={product} />
          </SplideSlide>
        ))}
      </Splide>
    </div>
  </div>
</section>
```

## ProductCard Sub-Component
```tsx
function ProductCard({ product }: { product: Product }) {
  return (
    <div class="flex flex-col items-center text-center group">
      {/* Circular product image */}
      <a href={product.href} class="block w-48 h-48 rounded-full overflow-hidden ring-2 ring-[rgb(104,48,40)] mb-4 transition-transform group-hover:scale-105">
        <Image src={product.image} alt={product.name} width={192} height={192} class="object-cover w-full h-full" />
      </a>
      
      {/* Product details */}
      <p class="text-xs text-[rgb(104,48,40)] opacity-70 mb-1">{product.ingredient1}</p>
      <a href={product.href} class="font-bold text-sm text-[rgb(104,48,40)] mb-1 hover:underline">
        {product.name}
      </a>
      
      {/* Star rating */}
      {product.rating && (
        <div class="flex gap-0.5 mb-3">
          {[1,2,3,4,5].map(i => (
            <StarIcon key={i} filled={i <= product.rating} class="w-4 h-4 text-[rgb(245,199,25)]" />
          ))}
        </div>
      )}
      
      {/* Shop button */}
      <a href={product.href} class="btn -brown text-sm py-2 px-4">
        <span>Shop Now</span>
      </a>
    </div>
  );
}
```

## Products Data
```ts
const products: Product[] = [
  {
    name: "Organic Apple Puree",
    href: "/products/apple-puree",
    image: "/images/products/apple-puree.jpg",
    ingredient1: "Apple",
    rating: 5,
  },
  {
    name: "Organic Oatmeal Cereal",
    href: "/products/oatmeal-cereal",
    image: "/images/products/oatmeal-cereal.jpg",
    ingredient1: "Whole Grain Oats",
    rating: 5,
  },
  {
    name: "Sweet Potato Puree",
    href: "/products/sweet-potato",
    image: "/images/products/sweet-potato.jpg",
    ingredient1: "Sweet Potato",
    rating: 4,
  },
  {
    name: "Pear & Spinach Pouch",
    href: "/products/pear-spinach",
    image: "/images/products/pear-spinach.jpg",
    ingredient1: "Pear, Spinach",
    rating: 5,
  },
  {
    name: "Puffs — Banana",
    href: "/products/banana-puffs",
    image: "/images/products/banana-puffs.jpg",
    ingredient1: "Banana",
    rating: 5,
  },
  {
    name: "Sesame Street® Wagon Wheels",
    href: "/products/wagon-wheels",
    image: "/images/products/wagon-wheels.jpg",
    ingredient1: "Multi-Grain",
    rating: 5,
  },
];
```

## Computed Styles

### Product card circle
- width: 192px (12rem) desktop
- height: 192px
- border-radius: 50%
- border: 2px solid rgb(104, 48, 40)
- overflow: hidden
- group-hover: scale(1.05)

### Product name
- font-family: ff-ernestine-pro, sans-serif
- font-size: 14px
- font-weight: bold
- color: rgb(104, 48, 40)

### Star rating
- Star color (filled): rgb(245, 199, 25) [gold]
- Star size: 16px × 16px

### Carousel overflow
- `.product-carousel .splide__track { overflow: visible; }` is in globals.css
- This allows partial cards to be visible at edges

## Wave Context
- Wave ABOVE this section: `<WaveSeparator className="text-[rgb(253,246,241)] w-full" />` in peach bg
- This section has cream bg

## Implementation Notes
1. Install Splide if not already: `npm install @splidejs/react-splide`
2. `"use client"` required
3. Import StarIcon from `src/components/icons.tsx`
4. Check `public/images/products/` for available product images; use actual file names
5. The Product type is in `src/types/index.ts`
