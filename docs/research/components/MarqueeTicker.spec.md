# MarqueeTicker Specification

## Overview
- **Target file:** `src/components/MarqueeTicker.tsx`
- **Position:** Appears between ShopByCategory and FoodPhilosophy sections
- **Interaction model:** CSS animation only (no JS)

## Visual Design
- **Background:** wavy/ribbon-like orange band (not a straight rectangle)
- **Height:** approximately 80px at desktop
- **Shape:** The band itself has a wavy top and bottom edge (created by box-shadow + clip-path, OR the section has wave-shaped pseudo-elements)
- **Text:** Single scrolling line repeating the same phrase
- **Direction:** Right to left (standard marquee direction)
- **Speed:** 20s linear infinite

## DOM Structure
```tsx
<section class="relative overflow-hidden bg-[rgb(252,236,227)] py-6">
  {/* Wave top */}
  <div class="absolute top-0 inset-x-0 text-[rgb(252,146,65)] h-4 overflow-hidden">
    <WaveSeparator flipped />
  </div>
  
  {/* Scrolling ticker */}
  <div class="overflow-hidden py-8">
    <div class="animate-marquee">
      {/* Duplicate items for seamless loop */}
      {[...items, ...items].map((item, i) => (
        <span key={i} class="font-display text-[rgb(104,48,40)] text-2xl lg:text-3xl uppercase px-6">
          {item} <span class="text-[rgb(255,140,0)]">✦</span>
        </span>
      ))}
    </div>
  </div>
  
  {/* Wave bottom */}
  <div class="absolute bottom-0 inset-x-0 text-[rgb(252,146,65)] h-4 overflow-hidden">
    <WaveSeparator />
  </div>
</section>
```

## Text Content (verbatim, repeating)
The marquee repeats this phrase on a loop:
- "Organic Goodness" ✦ "Simply Made" ✦ "For Little Ones" ✦ "Yummy & Nutritious" ✦ "Trusted Since 1985" ✦

Note: Exact phrases may vary — the key is the repeating pattern with divider icons between phrases.

## Computed Styles

### Outer section
- background-color: (none — uses peach bg as the ticker "rail" color)
- Actually the ticker has its own orange/warm background: rgb(254, 165, 0) or similar warm amber/orange

### Marquee text
- font-family: "Food Truck", sans-serif (display font)
- font-size: 1.5rem (24px) desktop, possibly smaller on mobile
- color: rgb(104, 48, 40) [brown]
- text-transform: uppercase

### Divider icon between phrases
- Character: ✦ or ★ or a small star/diamond
- Color: slightly different from the main text (gold or lighter brown)

### Animation
- CSS class: `.animate-marquee`
- animation: marquee 20s linear infinite
- @keyframes marquee: from { transform: translateX(0); } to { transform: translateX(-50%); }
- The content is duplicated (items appear twice) so the reset is invisible

## Implementation Notes
1. The ticker band has a distinct background — likely a warm orange/amber color OR the peach section has the ticker overlaid as an absolutely-positioned element with its own background
2. Duplicate the items array (spread twice) to fill the full marquee width seamlessly
3. The CSS animation is already defined in globals.css as `.animate-marquee`
4. No JS needed — pure CSS
5. Set `aria-hidden="true"` or `aria-label="Scrolling ticker"` for accessibility

## Responsive Behavior
- Same layout at all widths
- Font size may reduce slightly on mobile (text-xl vs text-3xl)
- Animation speed stays the same

## Background Color
The ticker background appears to be a warm orange band:
- Possibly: rgb(252, 167, 108) or rgb(255, 166, 0) [warm amber/orange]
- Or: `bg-[rgb(252,146,65)]` (warm orange)
- The peach color is `rgb(252, 236, 227)` which is the surrounding section bg
- The ticker itself is a distinctly darker, more saturated orange

Note: If exact color is uncertain, use `bg-orange-400` as approximation.
