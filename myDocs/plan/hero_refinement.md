# Implementation Plan: Hero Section Refinement

This plan details the adjustments to the landing page (`src/app/page.tsx`) to ensure a fixed 100vh layout, improved image-text contrast, and simplified social proof indicators.

## Objective
Constraint the entire hero and header within a literal `100vh` window, preventing scrolling and ensuring all interactive elements are immediately accessible.

## Proposed Changes

### 1. Asset Update
- **Background Image**: Use the newly generated minimalist sky-themed image.
    - **Move**: Copy `hero_bg_man_child_sky_1775563431935.png` to `public/hero-bg.png`.
- **Image Positioning**: Ensure `object-cover` and potentially `object-right` to keep the focus (man and child) visible while maintaining clear space for the text on the left.

### 2. Layout & Typography Adjustment
- **Global Container**:
    - Force `h-screen max-h-screen overflow-hidden` on the main wrapper.
- **Typography Scale**:
    - Reduce Headline font size from `text-8xl` to `text-6xl` (desktop) or `text-7xl` to prevent vertical overflow.
    - Tighten vertical spacing (`space-y-6` instead of `space-y-10` in key areas).
- **Header**:
    - Maintain standard height but ensure it doesn't push the hero content too far down.
- **Trust Elements**:
    - **DELETE**: Remove the second glassmorphism box (the grid of tags).
    - **KEEP**: Only the "Trusted Care Rate: 97%" box.

## Git Recommendations
- **Branch**: `fix/hero-layout-refinement`
- **Commit Message**: `style(landing): constrain hero to 100vh and simplify trust indicators`
- **Commit Description**:
    - Replaced background with a high-contrast minimalist sky image for better legibility.
    - Adjusted font scales and eliminated vertical scroll to fit content in a single viewport.
    - Removed redundant features tag box in favor of a cleaner hero layout.

## Verification Cycle
1. **TypeScript**: `npx tsc --noEmit`.
2. **Lint**: `npm run lint`.
3. **Build**: `npm run build`.
