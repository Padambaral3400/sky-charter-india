# Design Brief

## Direction
Sky Charter India — Premium luxury aviation marketplace with refined dark aesthetic, gold accents, and glass morphism.

## Tone
Refined luxury with editorial restraint. Dark sophisticated canvas emphasizing whitespace, premium typography, and restrained gold accents for a timeless, unforgettable brand presence.

## Differentiation
Gold-on-black luxury palette with glass morphism cards and cinematic aviation imagery creating a distinctive premium marketplace experience.

## Color Palette

| Token           | OKLCH           | Role                              |
| --------------- | --------------- | --------------------------------- |
| background      | 0.09 0.02 280   | Deep jet black, primary surface   |
| foreground      | 0.95 0.01 280   | Luxury white, readable text       |
| card            | 0.14 0.02 280   | Elevated dark layer, glass base   |
| primary         | 0.72 0.18 63    | Luxury Gold (#D4AF37 equiv)      |
| accent          | 0.72 0.18 63    | Sparing highlights, CTAs, gold    |
| muted           | 0.25 0.015 280  | Secondary UI, neutral muted       |
| destructive     | 0.55 0.2 25     | Alert/error red                   |

## Typography

- Display: Fraunces (serif) — hero headings, section titles, luxury positioning
- Body: General Sans (sans-serif) — body copy, UI labels, readability
- Scale: hero text-6xl tracking-tight, h2 text-4xl, labels text-sm uppercase tracking-widest, body text-base

## Elevation & Depth

Layered glass morphism through semi-transparent card backgrounds with backdrop blur. Cards at 0.14 L sit above 0.09 L background. Subtle shadows on interactive elements; no bright glow effects.

## Structural Zones

| Zone    | Background        | Border          | Notes                                       |
| ------- | ----------------- | --------------- | ------------------------------------------- |
| Header  | card/0.14 L glass | border/0.20 L   | Transparent glass navbar, sticky on scroll  |
| Content | background/0.09 L | —               | Alternate card sections with 0.14 L        |
| Footer  | card/0.14 L glass | border/0.20 L   | Luxury footer with newsletter signup        |

## Spacing & Rhythm

Large generous whitespace emphasizing editorial elegance. Hero section full viewport height. Section gaps 4rem–6rem. Content grouping in card containers (px-6 py-8). Micro-spacing with text-base line-height for luxury readability.

## Component Patterns

- Buttons: Gold primary (#D4AF37), rounded-lg, hover brightness increase, CTA focus on WhatsApp link
- Cards: Glass morphism with bg-white/8 backdrop-blur, border-1 border-border, rounded-2xl, shadow-subtle
- Badges: Inline gold text, minimal styling, uppercase labels for section markers

## Motion

- Entrance: Subtle fade-in on scroll, staggered timings for section cards (0.2s intervals)
- Hover: Slight brightness lift on cards, button state change on CTAs
- Decorative: Animated gold gradient accent lines, floating aircraft particle trails (canvas overlay)

## Constraints

- No pricing displayed anywhere — inquiry-based only
- Playfair Display / Cormorant Garamond NOT in bundled fonts; use Fraunces as luxury serif substitute
- Glass morphism uses rgba(255,255,255,0.08) for Glass White semantic color
- Aviation disclaimer on all relevant pages: marketplace platform, not airline, not aircraft owner
- WhatsApp CTAs link exclusively to +918000978809
- No public operator/admin login links in navigation

## Signature Detail

Gold gradient animation (linear-gradient(135deg, #D4AF37, #F5D37A, #D4AF37)) as accent stripe on hero section and floating elements, refined without being ostentatious—the standout visual identity marker.
