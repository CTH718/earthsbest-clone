# SiteFooter Specification

## Overview
- **Target file:** `src/components/SiteFooter.tsx`
- **Screenshot:** `docs/design-references/footer.png`
- **Interaction model:** static (hover states on links)

## DOM Structure
```
<footer>
  {/* Farm scene SVG separator (waves with farm illustration) */}
  <div class="overflow-hidden text-[rgb(245,199,25)]">
    <svg viewBox="0 0 1440 ..." preserveAspectRatio="none" class="w-full">
      {/* farm scene path data */}
    </svg>
  </div>

  {/* Main footer body — gold background */}
  <div class="bg-[rgb(245,199,25)] px-6 lg:px-16 pt-8 pb-16">
    <div class="container max-w-5xl mx-auto">
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        {/* Column 1: Logo + tagline + social + copyright */}
        <div>
          <EarthsBestLogo class="w-[80px] mb-6" />
          <p class="text-[rgb(104,48,40)] font-[ff-ernestine-pro] text-sm mb-6 max-w-[280px]">
            We have been doing what's best for little ones since 1985, producing simple, quality food
            you can trust. All because we believe every little one deserves to grow a love of good food.
          </p>
          <div class="flex gap-6 mb-6">
            <a href="https://www.instagram.com/earthsbest/" class="flex items-center gap-2">
              <InstagramIcon class="w-[30px]" />
              <span class="font-bold">Instagram</span>
            </a>
            <a href="https://www.facebook.com/earthsbest/" class="flex items-center gap-2">
              <FacebookIcon class="w-[30px]" />
              <span class="font-bold">Facebook</span>
            </a>
          </div>
          <p class="text-sm">© 2026 The Hain Celestial Group, Inc</p>
        </div>

        {/* Column 2: Support links */}
        <div>
          <h3 class="font-[ruddy] font-bold text-lg mb-4">Support</h3>
          <ul class="space-y-3">
            <li><a href="/contact">Contact</a></li>
            <li><a href="/faqs">FAQs</a></li>
            <li><a href="/our-standards">Our Standards</a></li>
          </ul>
        </div>

        {/* Column 3: Legal links */}
        <div>
          <h3 class="font-[ruddy] font-bold text-lg mb-4">Legals</h3>
          <ul class="space-y-3">
            <li><a href="/privacy-policy">Privacy Policy</a></li>
            <li><a href="/terms-of-use">Terms of Use</a></li>
            <li><a href="/cookie-policy">Cookie Policy</a></li>
            <li><a href="/do-not-sell">Do Not Sell or Share My Personal Information</a></li>
            <li><a href="/limit-use">Limit The Use of My Sensitive Personal Information</a></li>
          </ul>
        </div>
      </div>
    </div>

    {/* Fine print */}
    <div class="container max-w-5xl mx-auto mt-8 pt-6 border-t border-[rgba(104,48,40,0.2)]">
      <p class="text-xs text-[rgb(104,48,40)]">
        *Earth's Best® infant formula, baby food purees, finger foods, and toddler snacks are certified organic (excluding select Earth's Best® yogurt and frozen products).
      </p>
      <p class="text-xs text-[rgb(104,48,40)] mt-2">
        Sesame Street® and associated characters, trademarks and design elements are owned and licensed by Sesame Workshop. © 2026 Sesame Workshop. All rights reserved.
      </p>
    </div>
  </div>
</footer>
```

## Computed Styles

### Footer body
- background-color: rgb(245, 199, 25) [gold/mustard]
- color: rgb(104, 48, 40) [brown]

### Farm scene SVG separator
- SVG uses `currentColor` fill = the gold color (text-[rgb(245,199,25)])
- This creates a wave transition from the cream/white body to the gold footer
- Width: 100vw, height: auto, preserveAspectRatio: none

### Column headings (Support, Legals)
- font-family: ruddy, sans-serif
- font-weight: bold
- font-size: ~18px
- color: rgb(104, 48, 40)

### Links
- color: rgb(104, 48, 40)
- hover: underline
- font-size: ~14px
- font-family: ff-ernestine-pro

### Social icons
- width: 30px
- color: rgb(104, 48, 40) [currentColor]

### Logo in footer
- width: ~80px (smaller than header)

## States & Behaviors

### Link hover
- text-decoration: underline on hover
- no color change

## Text Content (verbatim)
**Tagline:** We have been doing what's best for little ones since 1985, producing simple, quality food you can trust. All because we believe every little one deserves to grow a love of good food.

**Support:** Contact | FAQs | Our Standards

**Legals:** Privacy Policy | Terms of Use | Cookie Policy | Do Not Sell or Share My Personal Information | Limit The Use of My Sensitive Personal Information

**Copyright:** © 2026 The Hain Celestial Group, Inc

**Fine print 1:** *Earth's Best® infant formula, baby food purees, finger foods, and toddler snacks are certified organic (excluding select Earth's Best® yogurt and frozen products).

**Fine print 2:** Sesame Street® and associated characters, trademarks and design elements are owned and licensed by Sesame Workshop. © 2026 Sesame Workshop. All rights reserved.

## Assets
- Logo: `public/images/logo.svg`
- InstagramIcon, FacebookIcon from `src/components/icons.tsx`
- Farm SVG: inline SVG (see below — a decorative farm scene illustration)
- Note: The farm SVG is a complex illustration with wheat, windmill, tractor, trees, fence, sun, cloud, rooster drawn as outlines in the gold color. Use a simplified version or extract from the live page.

## Responsive Behavior
- **Desktop (1440px):** 3-column grid: [logo/social] [support] [legals]
- **Mobile (390px):** Single column, stacked vertically
- **Breakpoint:** lg (1024px)

## Farm SVG Notes
The footer has a decorative SVG landscape (farm scene) at the top that transitions from the content background to gold. It shows:
- Rolling wave hills in gold (currentColor)
- Wheat stalks, windmill, tractor, fence, trees, rooster illustrated as line-art within the gold shape
- Use a simple wave shape if the complex farm SVG is not available; the key visual is the wave-to-gold transition
