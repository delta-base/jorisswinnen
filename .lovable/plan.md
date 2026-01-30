
# Change Bottleneck & Improvement Zone to Teal in all columns

## Overview
Update the "BOTTLENECK & IMPROVEMENT ZONE" card styling from red/destructive colors to teal.

## Changes Required

### File: `src/components/BottleneckImprovement.tsx`

**Line 93 - Card border and background:**
- Current: `border-destructive/30 bg-destructive/5`
- New: `border-teal-500/30 bg-teal-500/5`

**Line 95 - Title text color:**
- Current: `text-destructive`
- New: `text-teal-600`

**Line 96 - Emoji in title:**
- Current: `🔴`(the red circle is thematic for "bottleneck" - user can decide)- New: change to a teal-compatible emoji 

## Visual Result
- Card frame/border: Light teal outline
- Card background: Very light teal tint
- Title text: Teal color
- The red circle emoji to symbolize "bottleneck" change to a teal-compatible emoji
