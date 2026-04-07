# Implementation Plan: Landing Page Redesign

This plan outlines the steps to overhaul the main landing page (`src/app/page.tsx`) to match the provided reference image, maintaining the "Clinical White" color system (#1D6FB8).

## Objective
Create a high-impact, premium landing page with a hero-centric design, featuring social proof, dual CTAs, and interactive glassmorphism components.

## Proposed Changes

### 1. Asset Generation
- **Background Image**: Generate a high-resolution, professional photograph using Gemini.
    - **Prompt**: "A happy father giving his young child a piggyback ride outdoors under a clear blue sky, warm clinical lighting feel, high-quality photography, professional healthcare marketing style."
    - **Target Path**: `public/hero-bg.png`.

### 2. `src/app/page.tsx` Redesign
- **Main Container**:
    - `relative min-h-screen overflow-hidden`
    - Full-screen `next/image` background with a subtle gradient overlay to enhance text legibility.
- **Header**:
    - Glass-effect container (`backdrop-blur-sm bg-white/10`).
    - Left: "HMS" logo with clinical styling.
    - Right: "Login" (outline) and "Register" (solid) CTAs using the primary brand color (#1D6FB8).
- **Hero Content** (Left-aligned):
    - **Social Proof**: A stack of diverse avatars followed by the text "Trusted by 10k+ Healthcare Professionals".
    - **Headline**: "Your Trusted Partner in Modern Healthcare" (using bold serif or clean variable fonts).
    - **Primary CTAs**: Large "Login" button with a right arrow icon and a secondary "Register" button.
    - **Description**: "Comprehensive Care — Modern medical care where technology meets compassion. Manage your clinical journey seamlessly from anywhere."
- **Trust Elements** (Bottom-Right Overlay):
    - **Glassmorphism Box 1**: "Trusted Care Rate: 99% — Consistently satisfied with our management & support."
    - **Glassmorphism Box 2**: Feature tags with icons: "Secure", "Reliable", "Efficient", "Caring".

## Git Recommendations
- **Branch**: `feat/landing-page-v2`
- **Commit Message**: `feat(landing): redesign with hero background and glassmorphism trust blocks`
- **Commit Description**:
    - Created high-resolution hero background using AI generation.
    - Implemented a more cinematic layout based on user reference.
    - Replaced flat feature cards with integrated social proof and floating glass containers.
    - Mapped button styles and colors to the "Clinical White" theme variables.

## Verification Cycle
1. **TypeScript**: `npx tsc --noEmit`.
2. **Lint**: `npm run lint`.
3. **Build**: `npm run build`.
