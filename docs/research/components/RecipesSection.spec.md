# RecipesSection Specification

## Overview
- **Target file:** `src/components/RecipesSection.tsx`
- **Position:** Section 8 — after StartingSolids
- **Background:** `rgb(255, 238, 174)` [EB yellow] — same as page bg
- **Interaction model:** Static recipe card grid

## Visual Design
- Section heading: "Recipes" or "Yummy Recipes"
- Grid of 3–4 recipe cards
- Each card: image + title + tag pill (e.g., "Finger Foods")
- "See all recipes" CTA button
- Cards have rounded corners, subtle shadow

## DOM Structure
```tsx
<section class="bg-[rgb(255,238,174)] py-16 lg:py-24">
  <div class="container mx-auto px-4">
    {/* Section heading */}
    <div class="text-center mb-12">
      <p class="text-sm font-bold uppercase tracking-widest text-[rgb(104,48,40)] mb-2">
        Inspiration
      </p>
      <h2 class="font-heading text-4xl lg:text-5xl font-bold text-[rgb(104,48,40)]">
        Yummy Recipes
      </h2>
    </div>
    
    {/* Recipe grid */}
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
      {recipes.map((recipe) => (
        <a key={recipe.href} href={recipe.href}
           class="group block rounded-2xl overflow-hidden bg-[rgb(253,246,241)] hover:shadow-lg transition-shadow">
          {/* Card image */}
          <div class="relative aspect-[4/3] overflow-hidden">
            <Image
              src={recipe.image}
              alt={recipe.title}
              fill
              class="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          
          {/* Card content */}
          <div class="p-4">
            <p class="font-bold text-base text-[rgb(104,48,40)] mb-2 line-clamp-2">
              {recipe.title}
            </p>
            {recipe.tag && (
              <span class="inline-block px-3 py-1 rounded-full bg-[rgb(255,244,201)] text-xs font-bold text-[rgb(104,48,40)]">
                {recipe.tag}
              </span>
            )}
          </div>
        </a>
      ))}
    </div>
    
    {/* CTA */}
    <div class="text-center">
      <a href="/recipes" class="btn -yellow">
        <span>See All Recipes</span>
      </a>
    </div>
  </div>
</section>
```

## Recipes Data
```ts
const recipes = [
  {
    title: "Banana Oatmeal Baby Pancakes",
    href: "/recipes/banana-oatmeal-pancakes",
    image: "/images/recipes/banana-pancakes.jpg",
    tag: "Finger Foods",
  },
  {
    title: "Sweet Potato & Carrot Mash",
    href: "/recipes/sweet-potato-carrot-mash",
    image: "/images/recipes/sweet-potato-mash.jpg",
    tag: "First Foods",
  },
  {
    title: "Apple & Pear Puree",
    href: "/recipes/apple-pear-puree",
    image: "/images/recipes/apple-pear-puree.jpg",
    tag: "4+ Months",
  },
];
```

Note: Check `/public/images/recipes/` for actual downloaded images and use those filenames.

## Computed Styles

### Recipe card
- background: rgb(253, 246, 241) [cream]
- border-radius: 1rem (16px)
- overflow: hidden
- hover: box-shadow increases

### Card image
- aspect-ratio: 4/3
- object-fit: cover
- hover: scale(1.05) with transition

### Card title
- font-family: ff-ernestine-pro, sans-serif
- font-size: 16px
- font-weight: bold
- color: rgb(104, 48, 40)
- line-clamp: 2 lines

### Tag pill
- background: rgb(255, 244, 201) [soft yellow]
- border-radius: 999px
- font-size: 12px
- font-weight: bold
- color: rgb(104, 48, 40)
- padding: 4px 12px

### CTA button
- `.btn.-yellow`: gold background + brown text

## Responsive Behavior
- **Desktop (1440px):** 3-column grid
- **Tablet (768px):** 2-column grid
- **Mobile (390px):** 1-column stacked
- **Breakpoint:** sm (640px) and lg (1024px)
