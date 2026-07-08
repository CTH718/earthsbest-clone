# WaveSeparator Specification

## Overview
- **Target file:** `src/components/WaveSeparator.tsx`
- **Purpose:** Full-width decorative wave that creates section transitions using `currentColor` fill

## Usage
Two wave variants appear on the page:
1. **Above ShopByCategory:** `text-[rgb(253,246,241)]` → wave appears cream/white against yellow background
2. **Above FoodPhilosophy:** `text-[rgb(252,236,227)]` → wave appears peach against yellow background

## Component API
```tsx
interface WaveSeparatorProps {
  className?: string;      // Tailwind class for color (e.g. "text-eb-cream")
  flipped?: boolean;       // if true, flip vertically (wave points up)
}
```

## SVG Path
```
viewBox="0 0 1440 72"
preserveAspectRatio="none"
fill="currentColor"
fillRule="evenodd"

Path:
M1440 0H0v70.443c33.108.103 66.382-11.798 92.549-36.294C119.97 8.478 153.67-1.525 191.078 1.373c30.406 2.352 56.588 14.31 79.16 34.74 30.04 27.2 65.564 38.066 105.58 33.789 27.521-2.938 52.106-13.635 72.328-32.637 49.467-46.5 123.996-47.423 173.186-9.16 3.223 2.508 6.387 5.113 9.551 7.717 7.178 5.91 14.357 11.819 22.225 16.605 46.604 28.346 107.56 23.756 149.874-10.122 8.724-9.212 19.101-17.171 31.137-23.776 11.502-6.727 23.847-11.648 37.165-14.543 35.582-8.872 69.496-2.832 100.055 18.03a142.32 142.32 0 0 1 11.57 8.6 149.064 149.064 0 0 1 8.521 7.576c51.14 43.601 129.16 43.709 180.17-4.043 27.42-25.671 61.12-35.674 98.53-32.776 30.41 2.352 56.59 14.31 79.16 34.74 26.27 23.782 56.72 35.077 90.71 34.681V0Z
```

## Styles
- width: 100% (`w-full`)
- height: auto
- display: block
- `preserveAspectRatio="none"` — stretches horizontally across any viewport width

## Usage Examples
```tsx
{/* Transition to cream section */}
<WaveSeparator className="text-eb-cream w-full" />

{/* Transition to peach section (flipped to point down) */}
<WaveSeparator className="text-eb-peach w-full" flipped />
```

## Implementation
```tsx
export function WaveSeparator({ className, flipped }: WaveSeparatorProps) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1440 72"
      preserveAspectRatio="none"
      style={flipped ? { transform: 'scaleY(-1)' } : undefined}
    >
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M1440 0H0v70.443c33.108.103 66.382-11.798 92.549-36.294C119.97 8.478 153.67-1.525 191.078 1.373c30.406 2.352 56.588 14.31 79.16 34.74 30.04 27.2 65.564 38.066 105.58 33.789 27.521-2.938 52.106-13.635 72.328-32.637 49.467-46.5 123.996-47.423 173.186-9.16 3.223 2.508 6.387 5.113 9.551 7.717 7.178 5.91 14.357 11.819 22.225 16.605 46.604 28.346 107.56 23.756 149.874-10.122 8.724-9.212 19.101-17.171 31.137-23.776 11.502-6.727 23.847-11.648 37.165-14.543 35.582-8.872 69.496-2.832 100.055 18.03a142.32 142.32 0 0 1 11.57 8.6 149.064 149.064 0 0 1 8.521 7.576c51.14 43.601 129.16 43.709 180.17-4.043 27.42-25.671 61.12-35.674 98.53-32.776 30.41 2.352 56.59 14.31 79.16 34.74 26.27 23.782 56.72 35.077 90.71 34.681V0Z"
      />
    </svg>
  );
}
```

Note: WaveSeparator is ALREADY partially in icons.tsx as `WaveSeparator`. The component in `icons.tsx` should be moved/referenced from here. In fact, just use the existing `WaveSeparator` from `icons.tsx` — no separate file needed.
