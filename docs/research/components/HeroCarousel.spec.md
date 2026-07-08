# HeroCarousel Specification

## Overview
- **Target file:** `src/components/HeroCarousel.tsx`
- **Interaction model:** Auto-advancing carousel (Splide.js fade mode), 5s autoplay
- **Position:** Below SiteHeader, section 2 of the page

## Visual Design
- Full-width, no horizontal padding
- Desktop height: ~600px
- Mobile height: ~450px
- Slides transition via FADE (crossfade), not slide left/right
- Background color: rgb(255, 238, 174) [EB yellow] — consistent between slides
- Navigation: dots (bullets) at bottom center + arrows left/right

## Library
- Uses Splide.js (`@splidejs/react-splide`)
- Install: `npm install @splidejs/react-splide`
- Import CSS: `import '@splidejs/react-splide/css'`

## Slides Data

### Slide 1: "NEW Big Kid Snacks"
- **Eyebrow:** "NEW"
- **Heading:** "Big Kid Snacks"
- **Body:** "Level up your little one's snack game with our newest finger foods for growing appetites."
- **CTA button:** "Shop Now" → `/products/snacks`
- **Button style:** `.btn.-brown` (dark brown background, cream text)
- **Image:** `/images/hero/big-kid-snacks.png` — product screenshot/mockup (right side)
- **Background:** warm yellow `rgb(255, 238, 174)`

### Slide 2: "New grips on the block!"
- **Eyebrow:** "NEW"
- **Heading:** "New grips on the block!"
- **Body:** "Introducing our new finger foods with easy-grip ridges — perfectly designed for little hands learning to self-feed."
- **CTA button:** "Shop Finger Foods" → `/products/finger-foods`
- **Button style:** `.btn.-brown`
- **Image:** `/images/hero/grips-finger-foods.jpg` — composite of baby finger food products
- **Background:** warm yellow

## DOM Structure
```tsx
<section class="relative overflow-hidden bg-[rgb(255,238,174)]">
  <Splide
    options={{
      type: 'fade',
      autoplay: true,
      interval: 5000,
      pauseOnHover: false,
      arrows: true,
      pagination: true,
      rewind: true,
      speed: 600,
    }}
    aria-label="Product Highlights"
  >
    {slides.map((slide, i) => (
      <SplideSlide key={i}>
        <div class="container mx-auto px-4 lg:px-8 flex flex-col lg:flex-row items-center min-h-[450px] lg:min-h-[600px] py-12 lg:py-0">
          {/* Text content — left on desktop, center on mobile */}
          <div class="lg:w-1/2 text-center lg:text-left">
            <p class="text-sm font-bold uppercase tracking-widest text-[rgb(104,48,40)] mb-2">
              {slide.eyebrow}
            </p>
            <h1 class="font-display text-5xl lg:text-7xl text-[rgb(104,48,40)] mb-4 leading-tight">
              {slide.heading}
            </h1>
            <p class="text-base lg:text-lg text-[rgb(104,48,40)] mb-8 max-w-md">
              {slide.body}
            </p>
            <a href={slide.cta.href} class="btn -brown">
              <span>{slide.cta.text}</span>
            </a>
          </div>
          
          {/* Hero image — right on desktop, below on mobile */}
          <div class="lg:w-1/2 flex justify-center mt-8 lg:mt-0">
            <Image
              src={slide.image.src}
              alt={slide.image.alt}
              width={600}
              height={500}
              class="object-contain max-h-[400px] lg:max-h-[520px]"
              priority={i === 0}
            />
          </div>
        </div>
      </SplideSlide>
    ))}
  </Splide>
</section>
```

## Computed Styles

### Heading (h1)
- font-family: "Food Truck", sans-serif (display font)
- font-size: 4.5rem–6rem (72px–96px) desktop, 3rem mobile
- color: rgb(104, 48, 40)
- line-height: 1.1
- text-transform: uppercase (Food Truck is all-caps by default)

### Eyebrow text
- font-family: ff-ernestine-pro, sans-serif
- font-size: 12–14px
- font-weight: bold
- letter-spacing: 0.1em–0.15em
- text-transform: uppercase
- color: rgb(104, 48, 40)

### Body text
- font-family: ff-ernestine-pro, sans-serif
- font-size: 16–18px
- color: rgb(104, 48, 40)
- max-width: ~420px

### Navigation arrows
- Position: vertically centered, left/right edges of the slide
- Background: white circle or brown circle
- Arrow icon: chevron/arrow in brown or white

### Pagination dots
- Position: bottom center
- Active: filled brown circle
- Inactive: hollow or lighter circle

## Splide Overrides (CSS)
```css
/* Override Splide defaults to match EB style */
.splide__pagination__page { background: rgb(104, 48, 40); opacity: 0.4; }
.splide__pagination__page.is-active { background: rgb(104, 48, 40); opacity: 1; }
.splide__arrow { background: rgba(255,255,255,0.8); border-radius: 50%; }
.splide__arrow svg { fill: rgb(104, 48, 40); }
```

## Implementation Notes
1. Install: `npm install @splidejs/react-splide`
2. This is a client component: `"use client"`
3. Import: `import { Splide, SplideSlide } from '@splidejs/react-splide'`
4. Import: `import '@splidejs/react-splide/css'`
5. Use `next/image` for hero images with `priority` on first slide
6. Heading uses the `font-display` token (Food Truck font)
7. `"use client"` directive required for Splide

## Responsive Behavior
- **Desktop (1440px):** Text left, image right in 50/50 split
- **Mobile (390px):** Text center-top, image below — stacked vertically
- **Breakpoint:** lg (1024px)
