

# Bright Theme with Enhanced Q&A Focus

## Overview
Transform the dashboard from a dark "Industrial Navy" theme to a clean, bright/light theme while making the Owner Question (Q&A) call-to-action sections stand out as the primary interactive elements.

## Changes

### 1. Light Theme Color Palette
Update the CSS variables in `src/index.css` to use a bright, professional light theme:
- **Background**: Light gray/white (`0 0% 98%` or similar)
- **Cards**: Pure white with subtle shadows
- **Text**: Dark grays for readability
- **Borders**: Light gray for subtle separation
- **Muted elements**: Medium gray tones

### 2. Enhanced Q&A Call-to-Action Styling
Make the Owner Question sections visually prominent in `src/components/DashboardColumnCard.tsx`:
- Add stronger background colors matching each column (green/blue/amber tints)
- Add subtle shadow or glow effect to make Q&A boxes "pop"
- Make the "Answer this question" button more prominent with solid colors
- Add a subtle pulse animation to draw attention
- Increase padding and visual weight of the Q&A section

### 3. Component Style Updates

**DashboardColumnCard.tsx**:
- Update card styling to use light backgrounds
- Enhance the Q&A section with bolder colors and shadows
- Make buttons more prominent with column-specific accent colors

**HealthSummary.tsx**:
- Update gauge track color to light gray
- Ensure text colors work on light background

**KPIRow.tsx**:
- Update hover state for light theme
- Ensure status colors remain vibrant on light background

**Header.tsx**:
- Update to light header with dark text
- Adjust backdrop blur for light theme

### 4. CSS Utility Updates
Update `.card-industrial` class to use light gradients and shadows appropriate for a bright theme.

## Technical Details

The primary changes involve:
1. Inverting the HSL lightness values in CSS variables (dark → light for backgrounds, light → dark for text)
2. Updating the `colorConfig` object in DashboardColumnCard to use more saturated, prominent colors for the Q&A sections
3. Adding visual emphasis (shadows, borders, animations) to the Q&A call-to-action areas

## Files to Modify
- `src/index.css` - Theme variables and card styling
- `src/components/DashboardColumnCard.tsx` - Q&A section emphasis
- `src/components/HealthSummary.tsx` - Gauge and text colors
- `src/components/KPIRow.tsx` - Hover states and text
- `src/components/Header.tsx` - Light header styling

