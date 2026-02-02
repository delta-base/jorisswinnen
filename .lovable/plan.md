
# Add Health Score Explanation Prompt and Share Buttons to AI Assistants

## Overview
Enhance the three AI Assistants (Flow, Maturity, Value) with:
1. A first suggested prompt explaining how the health score is calculated
2. Share buttons to copy or share conversation threads to WhatsApp/social media

## Current Structure
The app has two AI interaction points:
- **AIChatDrawer**: Main chat drawer opened via FAB button (audience-based questions)
- **Owner QA in DashboardColumnCard**: Inline AI Q&A within each pillar card

---

## Changes Required

### 1. Add Health Score Explanation Prompt

#### File: `src/data/audienceQuestions.ts`

Add a pillar-specific health score question as the FIRST question in each question set:

```typescript
// New export for pillar-specific health prompts
export const healthScoreQuestions: Record<'flow' | 'maturity' | 'value', string> = {
  flow: 'How is the FLOW health score calculated? Explain which KPIs contribute and why.',
  maturity: 'How is the MATURITY health score calculated? Explain which KPIs contribute and why.',
  value: 'How is the VALUE health score calculated? Explain which KPIs contribute and why.',
};
```

#### File: `src/components/AIChatDrawer.tsx`

- Import the new `healthScoreQuestions`
- Add a highlighted "first prompt" button above the audience questions
- Style it with the pillar's accent color to make it stand out

#### File: `src/components/DashboardColumnCard.tsx`

- Add a quick-action button "Explain my health score" in the Owner QA section
- Clicking it sends the health score explanation question to the AI

---

### 2. Add Share Buttons

#### New Component: `src/components/ShareButtons.tsx`

Create a reusable component with share options:

```typescript
interface ShareButtonsProps {
  content: string;
  title?: string;
}

// Share options:
// - Copy to clipboard (with toast confirmation)
// - WhatsApp (using wa.me link)
// - Twitter/X (using intent URL)
// - LinkedIn (using share URL)
```

**Icons needed (from lucide-react):**
- `Copy` - Copy to clipboard
- `Share2` - WhatsApp/social share
- Or specific brand-like icons

**Share URL formats:**
- WhatsApp: `https://wa.me/?text=${encodeURIComponent(content)}`
- Twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(content)}`
- LinkedIn: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`

#### File: `src/components/AIChatDrawer.tsx`

- Add `ShareButtons` component after each assistant message
- Format content for sharing: include question + answer

#### File: `src/components/InlineAIResponse.tsx`

- Add `ShareButtons` at the bottom of the AI response
- Pass the full response content for sharing

---

## Visual Design

### Health Score Prompt Button
```text
+--------------------------------------------------+
| [Sparkle Icon] How is my [PILLAR] health score   |
|              calculated?                          |
+--------------------------------------------------+
```
- Styled with pillar accent color (green/blue/amber)
- Appears as first suggested question
- Prominent placement above audience selector

### Share Buttons Layout
```text
[Copy] [WhatsApp] [Twitter] [LinkedIn]
```
- Small icon buttons in a row
- Appears below each AI response
- Tooltip on hover explaining each action

---

## Technical Details

### Clipboard API
```typescript
const copyToClipboard = async (text: string) => {
  await navigator.clipboard.writeText(text);
  toast.success('Copied to clipboard');
};
```

### Share Content Format
```text
[Pillar] Health Score Insight

Q: [User's question]
A: [AI's response]

--
Shared from KPI Dashboard
```

### Files to Create
- `src/components/ShareButtons.tsx` - New reusable share component

### Files to Modify
- `src/data/audienceQuestions.ts` - Add health score questions
- `src/components/AIChatDrawer.tsx` - Add first prompt + share buttons
- `src/components/InlineAIResponse.tsx` - Add share buttons
- `src/components/DashboardColumnCard.tsx` - Add "Explain score" quick action
