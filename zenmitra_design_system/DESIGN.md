---
name: ZenMitra Design System
colors:
  surface: '#effdf3'
  surface-dim: '#d0ddd4'
  surface-bright: '#effdf3'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#e9f7ee'
  surface-container: '#e3f1e8'
  surface-container-high: '#deece2'
  surface-container-highest: '#d8e6dd'
  on-surface: '#121e19'
  on-surface-variant: '#3d4a41'
  inverse-surface: '#27332d'
  inverse-on-surface: '#e6f4eb'
  outline: '#6d7a70'
  outline-variant: '#bccabe'
  surface-tint: '#006d42'
  primary: '#006d42'
  on-primary: '#ffffff'
  primary-container: '#39b77a'
  on-primary-container: '#004226'
  inverse-primary: '#64dd9c'
  secondary: '#006d44'
  on-secondary: '#ffffff'
  secondary-container: '#93f3bc'
  on-secondary-container: '#007147'
  tertiary: '#74584b'
  on-tertiary: '#ffffff'
  tertiary-container: '#bd9b8c'
  on-tertiary-container: '#4b3328'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#81fab6'
  primary-fixed-dim: '#64dd9c'
  on-primary-fixed: '#002111'
  on-primary-fixed-variant: '#005231'
  secondary-fixed: '#96f6bf'
  secondary-fixed-dim: '#7ad9a4'
  on-secondary-fixed: '#002111'
  on-secondary-fixed-variant: '#005232'
  tertiary-fixed: '#ffdbcb'
  tertiary-fixed-dim: '#e3bfaf'
  on-tertiary-fixed: '#2a170d'
  on-tertiary-fixed-variant: '#5a4135'
  background: '#effdf3'
  on-background: '#121e19'
  surface-variant: '#d8e6dd'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 60px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  section: 64px
  gutter: 20px
  margin-mobile: 20px
  margin-desktop: 80px
---

## Brand & Style
The design system focuses on a "Calm Modern" aesthetic specifically tailored for mental wellness. It centers on the concept of "Digital Breathing Space"—a UI that feels expansive, quiet, and supportive. 

The style blends **Minimalism** with **Soft UI** principles. By utilizing high levels of whitespace (negative space) and organic, rounded geometry, the interface reduces cognitive load and anxiety. The target audience seeks clarity and peace; therefore, the emotional response should be one of safety, approachability, and gentle guidance. Visuals are intentionally soft, avoiding sharp edges or aggressive transitions in favor of human-centered, tactile surfaces.

## Colors
The palette is rooted in nature-inspired greens to promote tranquility. 

- **Primary & Deep Green:** Used for main actions and brand presence.
- **Surface Strategy:** The system uses a layered "Mint" approach. `background` is the base, while `surface` (Pure White) is used for cards to create a "lifted" feel. `mint_soft` and `mint_light` act as subtle containers for secondary information.
- **Accents:** Peach, Lavender, and Sky are used sparingly for categorization (e.g., mood tracking, different types of therapy) to provide warmth without overstimulating the user.
- **Emergency:** A muted red is reserved strictly for high-priority health alerts or crisis intervention triggers.

## Typography
Plus Jakarta Sans is utilized for its modern, friendly, and slightly rounded terminals which mirror the soft UI components. 

- **Headlines:** Large and expressive. Use `display-lg` for welcome screens and "Hero" moments in meditation sessions.
- **Body:** `body-lg` is preferred for long-form reading (articles/journaling) to ensure maximum comfort and legibility. 
- **Hierarchy:** Maintain high contrast between headlines (Dark Text #25312B) and body text (Secondary Text #66736D) to guide the eye effortlessly through the content.

## Layout & Spacing
The layout follows a **Bento Grid** philosophy—organizing content into distinct, rounded containers of varying sizes. This creates an organized yet organic feel.

- **Grid:** Use a 12-column grid for desktop and a 4-column grid for mobile. 
- **Bento Logic:** Mix 1x1, 2x1, and 2x2 card spans to create visual interest. Asymmetric layouts are encouraged to feel less "corporate" and more "human."
- **Rhythm:** Use large `section` spacing (64px+) between major functional blocks to allow the design to "breathe." Never crowd elements; if in doubt, increase the `md` or `lg` padding.

## Elevation & Depth
Depth is achieved through **Tonal Layering** and **Ambient Shadows** rather than heavy borders.

- **Shadows:** Use a single, signature soft shadow for elevated cards: `0 8px 30px rgba(35, 70, 50, 0.06)`. This subtle green-tinted shadow ensures the surface feels integrated with the background.
- **Z-Axis:** 
    - **Level 0 (Base):** Background (#F7FBF8).
    - **Level 1 (Cards):** Surface (#FFFFFF) with the signature shadow.
    - **Level 2 (Modals/Overlays):** Surface (#FFFFFF) with a slightly deeper shadow `0 12px 40px rgba(35, 70, 50, 0.1)`.
- **Transitions:** When interacting with elements, use "Gentle Scales" (1.02x) and "Subtle Lifts" (moving -4px on the Y-axis) with a 300ms ease-out curve.

## Shapes
The shape language is extremely rounded to communicate friendliness and safety.

- **Large Components (Cards, Bento Boxes):** Use a generous radius of 24px (up to 28px for very large sections).
- **Small Components (Buttons, Inputs):** Use 14px to maintain a cohesive look with the larger cards while ensuring they still look like interactable elements.
- **Pill Shapes:** Reserved for "Status" indicators or "Chips" to provide a distinct visual contrast from functional buttons.

## Components
- **Buttons:**
    - *Primary:* Solid Soft Zen Green (#39B77A) with white text. 14px radius.
    - *Secondary:* Very Light Mint (#F0FAF4) background with Primary Green text. No border.
- **Cards:** White (#FFFFFF) background, 24px radius, signature ambient shadow. Internal padding should be `lg` (24px).
- **Inputs:** Soft Mint (#E7F6ED) background, no border in default state. On focus, transition to a 2px Primary Green border.
- **Chips:** Pill-shaped, using the Accent colors (Peach, Lavender, Sky) at 15% opacity with dark-toned text for categorization.
- **Progress Bars:** Thick, 8px height, rounded ends. Use Soft Zen Green for progress and Very Light Mint for the track.
- **Mood Selector:** Large, circular or highly rounded 2x2 bento cards that scale gently on hover to provide tactile feedback.