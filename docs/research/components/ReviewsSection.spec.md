# ReviewsSection Specification

## Overview
- **Target file:** `src/components/ReviewsSection.tsx`
- **Position:** Section 11 — after MarqueeTicker
- **Background:** `rgb(253, 246, 241)` [cream]
- **Interaction model:** Static grid of review cards (or Splide carousel on mobile)

## Visual Design
- Section heading: "What Parents Are Saying" or "Reviews"
- Star rating aggregate (e.g., "4.8 out of 5") with large stars
- Grid of 3 review cards
- Each card: star rating + review text + reviewer name + optional product photos
- "Write a Review" CTA

## DOM Structure
```tsx
<section class="bg-[rgb(253,246,241)] py-16 lg:py-24">
  <div class="container mx-auto px-4">
    {/* Section heading */}
    <div class="text-center mb-12">
      <p class="text-sm font-bold uppercase tracking-widest text-[rgb(104,48,40)] mb-2">
        Community
      </p>
      <h2 class="font-heading text-4xl lg:text-5xl font-bold text-[rgb(104,48,40)] mb-4">
        What Parents Are Saying
      </h2>
      {/* Aggregate rating */}
      <div class="flex items-center justify-center gap-2">
        <div class="flex gap-1">
          {[1,2,3,4,5].map(i => (
            <StarIcon key={i} class="w-6 h-6 text-[rgb(245,199,25)]" />
          ))}
        </div>
        <span class="font-bold text-lg text-[rgb(104,48,40)]">4.8 out of 5</span>
      </div>
    </div>
    
    {/* Review cards */}
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
      {reviews.map((review, i) => (
        <div key={i} class="bg-white rounded-2xl p-6 shadow-sm">
          {/* Star rating */}
          <div class="flex gap-1 mb-3">
            {[1,2,3,4,5].map(j => (
              <StarIcon key={j} filled={j <= review.rating} class="w-5 h-5 text-[rgb(245,199,25)]" />
            ))}
          </div>
          
          {/* Review text */}
          <p class="text-sm text-[rgb(104,48,40)] mb-4 line-clamp-4">
            "{review.text}"
          </p>
          
          {/* Reviewer photos */}
          {review.images && (
            <div class="flex gap-2 mb-4">
              {review.images.map((img, k) => (
                <Image key={k} src={img} alt="User review photo" width={60} height={60}
                  class="rounded-lg object-cover w-14 h-14" />
              ))}
            </div>
          )}
          
          {/* Reviewer name */}
          <p class="text-xs font-bold uppercase tracking-wide text-[rgb(104,48,40)] opacity-70">
            — {review.reviewer}
          </p>
        </div>
      ))}
    </div>
    
    {/* CTA */}
    <div class="text-center">
      <a href="/reviews" class="btn -brown">
        <span>See All Reviews</span>
      </a>
    </div>
  </div>
</section>
```

## Reviews Data
```ts
const reviews: Review[] = [
  {
    rating: 5,
    text: "My baby absolutely loves the apple puree! It's the only brand I trust for my little one. Pure ingredients with no added fillers.",
    reviewer: "Sarah M., mama of 2",
    images: ["/images/reviews/user-photo-1.jpg"],
  },
  {
    rating: 5,
    text: "We started with Earth's Best oatmeal cereal at 4 months and it has been a total game changer. So easy to prepare and my baby cleans the bowl every time!",
    reviewer: "James & Lisa K.",
  },
  {
    rating: 5,
    text: "Love that everything is certified organic. The wagon wheels are perfect for my 10-month-old who is just starting to self-feed!",
    reviewer: "Priya T., first-time mom",
    images: ["/images/reviews/user-photo-2.jpg", "/images/reviews/user-photo-3.jpg"],
  },
];
```

## Computed Styles

### Review card
- background-color: white (rgb(255, 255, 255))
- border-radius: 1rem (16px)
- padding: 1.5rem (24px)
- box-shadow: 0 1px 3px rgba(0,0,0,0.08)

### Review text
- font-family: ff-ernestine-pro, sans-serif
- font-size: 14px
- color: rgb(104, 48, 40)
- line-clamp: 4

### Reviewer name
- font-size: 12px
- font-weight: bold
- text-transform: uppercase
- letter-spacing: 0.05em
- opacity: 0.7

### Star icons
- Filled: text-[rgb(245,199,25)] [gold]
- Size: 20px (w-5 h-5) in cards, 24px (w-6 h-6) in aggregate

### User review photos
- 56px × 56px
- border-radius: 0.5rem (rounded-lg)
- object-fit: cover

## Import
- StarIcon from `src/components/icons.tsx`
- Review type from `src/types/index.ts`
