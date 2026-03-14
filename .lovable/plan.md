

# Add Enablement Manager Persona to AI Assistant

## Overview

Add a third audience persona "Enablement Manager" to the AI chat drawer, available on all pillars but with sales-enablement-focused questions. This requires updating the type, data, labels, and the drawer's icon logic.

## Changes

### 1. `src/data/audienceQuestions.ts`
- Extend `AudienceType` union: `'executive' | 'delivery' | 'enablement'`
- Add `enablement` key to `audienceQuestions` with 5 question sets (Business Value & Outcomes, Stakeholders & Confidence, Performance & Risk, Investment & Prioritization, Direction & Accountability) using all 20 provided questions
- Add `enablement: 'Enablement Manager'` to `audienceLabels`

### 2. `src/components/AIChatDrawer.tsx`
- Import a suitable icon (e.g., `GraduationCap` from lucide) for the enablement persona
- Update the icon conditional in the `SelectTrigger` to handle 3 audiences
- Add a third `SelectItem` for `enablement` with the icon and label

No other files need changes — the drawer already iterates `questionSets` dynamically from the selected audience.

