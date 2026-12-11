---
name: "PARKmate — Wayfinding Grid"
description: "High-contrast urban parking signage palette with crisp modular grid geometry, superellipse headlines, and monospace bay codes for multi-mall wayfinding."
---

## Overview

PARKmate is a multi-mall smart parking management platform serving three distinct roles: **Drivers (Mall Visitors)**, **Mall Parking Assistants**, and **Mall / Platform Administrators**. The design system pairs a rich architectural **Burgundy** (`#6E142E`) primary accent with deep wine-charcoal ink (`#1F1A1C`) on warm alabaster surfaces (`#FFF8F8`), ensuring instant legibility in dim basement garages as well as bright daylight.

The visual language is **Modular Grid Sharp**: crisp 1px structural borders, 8px card radii, 4px bay-chip radii, and tabular monospace identifiers (`B2-ZA-024`) so floor levels, zones, and bay numbers scan at a glance.

## Colors

The palette pairs deep Burgundy (`brand-burgundy: #6E142E`, `on-brand-burgundy: #FFFFFF`) and wine-charcoal ink (`on-surface: #1F1A1C`) with accessible light-mode semantic roles. Status colors (`success`, `warning`, `error`) are strictly reserved for parking bay availability and operational alerts—never used decoratively—and are always paired with text labels or icons.

```yaml
colors:
  brand-burgundy: "#6E142E"
  on-brand-burgundy: "#FFFFFF"
  success: "#156D3F"
  on-success: "#FFFFFF"
  success-container: "#D3F4DF"
  on-success-container: "#0B4627"
  warning: "#8C5000"
  on-warning: "#FFFFFF"
  warning-container: "#FFE0B8"
  on-warning-container: "#593100"
  light:
    primary: "#4E001A"
    on-primary: "#FFFFFF"
    primary-container: "#6E142E"
    on-primary-container: "#FFFFFF"
    secondary: "#2B181E"
    on-secondary: "#FFFFFF"
    secondary-container: "#F9D7DF"
    on-secondary-container: "#2B181E"
    tertiary: "#006A6A"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#D3F4EF"
    on-tertiary-container: "#003838"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FFF8F8"
    on-background: "#1F1A1C"
    surface: "#FFF8F8"
    surface-dim: "#E2D7DA"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#FCF1F3"
    surface-container: "#F6EBEE"
    surface-container-high: "#F0E5E8"
    surface-container-highest: "#EBE0E2"
    on-surface: "#1F1A1C"
    surface-variant: "#F8DCDE"
    on-surface-variant: "#554244"
    outline: "#7D6669"
    outline-variant: "#DBC0C3"
    inverse-surface: "#352F31"
    inverse-on-surface: "#F9EEF1"
    inverse-primary: "#4E001A"
  dark:
    primary: "#FFB2BD"
    on-primary: "#630A26"
    primary-container: "#6E142E"
    on-primary-container: "#FFD9DE"
    secondary: "#DFBEC6"
    on-secondary: "#402A31"
    secondary-container: "#584047"
    on-secondary-container: "#F9EEF1"
    tertiary: "#99D4B0"
    on-tertiary: "#003822"
    tertiary-container: "#004228"
    on-tertiary-container: "#B4F0CB"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#171214"
    on-background: "#EBE0E2"
    surface: "#171214"
    surface-dim: "#171214"
    surface-bright: "#3E383A"
    surface-container-lowest: "#110D0F"
    surface-container-low: "#1F1A1C"
    surface-container: "#231E20"
    surface-container-high: "#2E282B"
    surface-container-highest: "#393335"
    on-surface: "#EBE0E2"
    surface-variant: "#554244"
    on-surface-variant: "#DBC0C3"
    outline: "#A38B8D"
    outline-variant: "#554244"
    inverse-surface: "#EBE0E2"
    inverse-on-surface: "#352F31"
    inverse-primary: "#A03B52"
```

## Typography

**Saira** provides geometric, architectural signage authority for headlines and section titles. **Duru Sans** delivers clean, open legibility for body copy, form labels, and instructions. **Spline Sans Mono** renders bay codes (`B2-ZA-024`), timestamps, and site IDs with crisp tabular alignment.

```yaml
typography:
  display-lg:
    fontFamily: "Saira"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Saira"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Saira"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.2px
  headline-lg-mobile:
    fontFamily: "Saira"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.1px
  headline-md:
    fontFamily: "Saira"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Saira"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Duru Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Duru Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Duru Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Duru Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-md:
    fontFamily: "Spline Sans Mono"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.25px
  mono-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
```

## Layout & Spacing

Mobile screens (Driver and Mall Assistant) use a single-column fluid grid (`16px` page margin, `12px`–`16px` section gaps, minimum `44px` touch targets). Desktop screens (Admin) use a 12-column grid within a `1280px` max-width container (`24px` gutters and margins). Spacing follows a strict `4px` / `8px` modular step.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 24px
  section: 32px
  page-margin: 16px
```

## Elevation & Depth

Flat tonal layering with crisp 1px `outline-variant` hairline borders. Primary focal cards (such as the saved parked vehicle card or active bay map) sit on `surface-container-lowest` (`#FFFFFF`) over `surface` (`#F9F9FA`), without heavy drop shadows or glassmorphism blurs.

## Shapes

Modular Grid Sharp geometry: cards and containers use `8px` (`DEFAULT`), interactive buttons and inputs use `8px`, and parking bay tiles, status badges, and zone chips use `4px` (`sm`).

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 8px
  lg: 12px
  full: 9999px
```

## Motion & Micro-interaction

Fast, mechanical transitions matching physical wayfinding signage. Interactive bay selections and tab switches settle in `120ms`, while drawers or confirmation banners enter in `200ms`. No decorative loops or layout animations.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 140ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Direct, calm, and operational—like clear mall parking signage. Avoid marketing fluff or buzzwords.
- **Capitalisation:** Sentence case for headings, labels, and button actions (`Save Parked Bay`, `Update Bay Status`, `Add Mall Site`). Uppercase monospace only for bay/zone codes (`B2-ZA-024`).
- **Terminology:** Always use **Mall**, **Floor**, **Zone**, and **Bay** consistently across Driver, Assistant, and Admin interfaces.
- **Data transparency:** Every availability figure must display its **source** (e.g., `Demo Data` or `Manual Operator Update`) and **last-updated timestamp** (`Updated 2m ago`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
