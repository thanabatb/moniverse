# Moniverse Design System

## Brand Direction

Moniverse should feel:

- bright and confident
- financially sharp, not corporate
- modern, clean, and slightly experimental
- calm in structure, energetic in emphasis

The palette combines high-energy lime tones with grounded olive and muted
neutral surfaces. The result should feel intentional rather than loud.

## Core Palette

### Primary

- `primary-500`: `#C8FF00`
- Role: main CTA, active states, strongest emphasis

### Secondary

- `secondary-500`: `#D2F91F`
- Role: supporting emphasis, hover states, tags, chart secondary highlights

### Background

- `background-50`: `#D7DBB9`
- Role: app background, large page surfaces, soft panels

### Surface

- `surface-300`: `#9B9D92`
- Role: secondary panels, muted cards, dividers, disabled surfaces

### Ink

- `ink-900`: `#222715`
- Role: primary text, dark UI, borders, icons, strong contrast elements

## Semantic Tokens

Use semantic tokens in implementation rather than raw palette values.

```css
:root {
  --color-primary: #C8FF00;
  --color-primary-hover: #D2F91F;
  --color-secondary: #D2F91F;
  --color-background: #D7DBB9;
  --color-surface: #F2F4E8;
  --color-surface-muted: #9B9D92;
  --color-border: #7F8377;
  --color-text: #222715;
  --color-text-muted: #4E5441;
  --color-text-on-dark: #F5F7EC;
  --color-card: rgba(255, 255, 255, 0.78);
  --color-success: #A6E22E;
  --color-warning: #D2F91F;
  --color-danger: #7A2E2E;
}
```

## Color Usage Rules

### Primary

Use `primary` for:

- primary buttons
- active navigation
- key financial highlight numbers
- focus states
- chart hero data series

Do not use `primary` as a full-page background. It is too intense for large
surfaces.

### Secondary

Use `secondary` for:

- button hover states
- pills and badges
- chart secondary series
- subtle emphasis blocks

### Background

Use `background-50` for:

- page canvas
- dashboard backdrop
- soft section backgrounds

### Surface

Use `surface` and `surface-muted` for:

- cards
- tables
- form containers
- disabled and low-priority UI

### Text

Use `ink-900` as the default text color.

- Main text: `#222715`
- Muted text: `#4E5441`
- Text on dark surfaces: `#F5F7EC`

Avoid long-form body text in lime or gray. Keep reading surfaces calm and high
contrast.

## Typography

## Font Direction

- Headings: geometric, bold, compact
- Body: neutral sans-serif with high readability

## Recommended Stack

```css
--font-heading: "Space Grotesk", "Avenir Next Condensed", "Segoe UI", sans-serif;
--font-body: "IBM Plex Sans", "Avenir Next", "Segoe UI", sans-serif;
```

## Type Scale

- `display`: 48px / 1.0 / 600
- `h1`: 40px / 1.05 / 600
- `h2`: 32px / 1.1 / 600
- `h3`: 24px / 1.15 / 600
- `body-lg`: 18px / 1.6 / 400
- `body`: 16px / 1.6 / 400
- `body-sm`: 14px / 1.5 / 400
- `label`: 12px / 1.2 / 500 / uppercase optional

## Spacing

Use a 4px base grid.

- `space-1`: 4px
- `space-2`: 8px
- `space-3`: 12px
- `space-4`: 16px
- `space-5`: 20px
- `space-6`: 24px
- `space-8`: 32px
- `space-10`: 40px
- `space-12`: 48px
- `space-16`: 64px

## Radius

Moniverse should feel soft but not bubbly.

- `radius-sm`: 10px
- `radius-md`: 16px
- `radius-lg`: 24px
- `radius-xl`: 32px

Use larger radii on dashboard cards and hero containers.

## Shadow and Depth

Use soft elevation, not harsh drop shadows.

```css
--shadow-sm: 0 8px 20px -14px rgba(34, 39, 21, 0.25);
--shadow-md: 0 18px 40px -24px rgba(34, 39, 21, 0.3);
--shadow-lg: 0 30px 80px -40px rgba(34, 39, 21, 0.38);
```

## Component Guidance

### Buttons

#### Primary Button

- background: `--color-primary`
- text: `--color-text`
- hover: `--color-primary-hover`
- radius: `radius-md`

#### Secondary Button

- background: transparent or `--color-card`
- text: `--color-text`
- border: `1px solid --color-border`

### Cards

- use translucent light surfaces over soft background
- important dashboard cards can use dark olive with pale text
- highlight cards may use a lime top border or small accent chip

### Inputs

- background: white or soft ivory
- border: muted gray-olive
- focus ring: lime
- labels: dark olive or muted olive

### Tables

- page background stays soft
- table rows stay bright and readable
- selected or hovered row can use a very pale lime tint

### Metric Tiles

- label: muted text
- value: dark ink
- important positive state: accent underline or icon in lime

### Badges

- default: pale lime background with dark text
- muted: soft gray background with dark text
- warning: secondary chartreuse with dark text

## Dashboard Visual Language

For financial screens:

- keep base surfaces neutral and breathable
- use lime only for action, trends, and key totals
- use olive-black for trust and structural clarity
- allow one strong accent area per screen, not five

Recommended distribution:

- 70% background / surface neutrals
- 20% dark olive text and structure
- 10% lime/chartreuse emphasis

## Accessibility Notes

- Always use dark text on lime backgrounds
- Avoid lime text on pale backgrounds for long labels
- Ensure body text contrast remains high on `background-50`
- Do not place muted gray text on `surface-muted`
- Prefer dark olive text over pure black for a more integrated look

## Motion

Motion should feel crisp and deliberate.

- fast hover transitions: `120ms - 160ms`
- panel reveal: `220ms - 280ms`
- staggered dashboard load: small upward fade, not spring-heavy

Avoid decorative motion that makes financial workflows feel unstable.

## Implementation Notes

When translating this system into code:

1. Store all colors as CSS variables first.
2. Map semantic tokens in Tailwind or utility classes.
3. Keep a strict distinction between `background`, `surface`, and `accent`.
4. Do not use raw palette values directly inside feature components unless the
   token does not already exist.

## UI Principle Summary

Moniverse should look like:

- a calm financial workspace
- with flashes of energetic lime confidence
- grounded by dark olive structure
- and softened by sage-toned backgrounds
