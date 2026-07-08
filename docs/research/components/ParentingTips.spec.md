# ParentingTips Specification

## Overview
- **Target file:** `src/components/ParentingTips.tsx`
- **Position:** Section 9 — after RecipesSection
- **Background:** `rgb(252, 236, 227)` [peach] 
- **Interaction model:** Static article card grid

## Visual Design
- Section heading: "Parenting Tips" or "Helpful Stuff"
- Grid of 2–3 article cards
- Each card: image + category tag + title + excerpt snippet
- "See all articles" CTA
- Cards have rounded corners and hover effect

## DOM Structure
```tsx
<section class="bg-[rgb(252,236,227)] py-16 lg:py-24">
  <div class="container mx-auto px-4">
    {/* Section heading */}
    <div class="text-center mb-12">
      <p class="text-sm font-bold uppercase tracking-widest text-[rgb(104,48,40)] mb-2">
        Advice & Support
      </p>
      <h2 class="font-heading text-4xl lg:text-5xl font-bold text-[rgb(104,48,40)]">
        Helpful Stuff
      </h2>
    </div>
    
    {/* Article grid */}
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
      {articles.map((article) => (
        <a key={article.href} href={article.href}
           class="group block rounded-2xl overflow-hidden bg-[rgb(253,246,241)] hover:shadow-lg transition-shadow">
          {/* Card image */}
          <div class="relative aspect-[16/9] overflow-hidden">
            <Image
              src={article.image}
              alt={article.title}
              fill
              class="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          
          {/* Card content */}
          <div class="p-5">
            {article.category && (
              <span class="text-xs font-bold uppercase tracking-wide text-[rgb(104,48,40)] opacity-70 mb-2 block">
                {article.category}
              </span>
            )}
            <h3 class="font-bold text-lg text-[rgb(104,48,40)] mb-2 line-clamp-2 font-heading">
              {article.title}
            </h3>
            {article.excerpt && (
              <p class="text-sm text-[rgb(104,48,40)] line-clamp-3 opacity-80">
                {article.excerpt}
              </p>
            )}
          </div>
        </a>
      ))}
    </div>
    
    {/* CTA */}
    <div class="text-center">
      <a href="/helpful-stuff" class="btn -brown">
        <span>See All Articles</span>
      </a>
    </div>
  </div>
</section>
```

## Articles Data
```ts
const articles: Article[] = [
  {
    title: "When to Start Solids: Signs Your Baby is Ready",
    href: "/helpful-stuff/when-to-start-solids",
    image: "/images/articles/start-solids.jpg",
    category: "Starting Solids",
    excerpt: "Most babies are ready to start solids between 4–6 months. Here are the signs to look for...",
  },
  {
    title: "Best First Foods for Babies",
    href: "/helpful-stuff/best-first-foods",
    image: "/images/articles/first-foods.jpg",
    category: "Nutrition",
    excerpt: "Choosing the right first foods sets the stage for a lifetime of healthy eating...",
  },
  {
    title: "Managing Food Allergies in Babies",
    href: "/helpful-stuff/food-allergies",
    image: "/images/articles/food-allergies.jpg",
    category: "Health & Safety",
    excerpt: "Introducing potentially allergenic foods early may actually help prevent allergies...",
  },
];
```

Note: Check `/public/images/articles/` for actual downloaded images.

## Computed Styles

### Section background
- background-color: rgb(252, 236, 227) [peach]

### Article card
- background: rgb(253, 246, 241) [cream]
- border-radius: 1rem
- overflow: hidden
- hover: box-shadow

### Card image aspect
- aspect-ratio: 16/9
- object-fit: cover

### Card title
- font-family: ruddy, sans-serif
- font-size: 18px (1.125rem)
- font-weight: bold
- color: rgb(104, 48, 40)
- line-clamp: 2

### Category tag
- font-size: 12px
- font-weight: bold
- letter-spacing: 0.05em
- text-transform: uppercase
- opacity: 0.7

### Excerpt
- font-size: 14px
- opacity: 0.8
- line-clamp: 3

## Responsive Behavior
- **Desktop (1440px):** 3-column grid
- **Tablet (768px):** 2-column grid
- **Mobile (390px):** 1-column stacked

## Note on Actual Content
The exact articles shown on earthsbest.com will differ. Check if there are actual article images in `/public/images/` from the download script, and adjust filenames accordingly. Use placeholder content if images are missing.
