
# Interactive Owner Question AI Enhancement

## Overview
Replace the separate chatbot drawer with an inline AI-powered Q&A experience embedded directly in the Owner Question section. When users answer the Owner Question, the AI will analyze their input against the pillar's KPI data and provide a concise, data-driven response inline - creating a focused dialogue rather than a general chat.

## User Experience

### Current Flow (being replaced)
1. User answers Owner Question → toast notification → answer disappears
2. Separate AI chat drawer opened via floating button

### New Flow
1. User answers the Owner Question (e.g., "WIP is too high because of blocking dependencies")
2. AI responds **inline** with a concise, data-relevant insight card
3. User can continue the dialogue with follow-up questions
4. Conversation stays focused on the Owner Question topic

### Visual Design
- After submitting an answer, show a compact AI response card below the question
- Response includes: brief insight (2-3 sentences max) + 1-2 bullet actions
- Optional follow-up input to continue the Q&A thread
- Clear visual distinction between user answers and AI responses

## Technical Changes

### 1. Update DashboardColumnCard Component
Modify `src/components/DashboardColumnCard.tsx`:
- Add state to track Q&A conversation (user answers + AI responses)
- Display inline conversation thread in the Q&A section
- Show AI response card with loading state
- Add optional follow-up input after AI responds
- Remove dependency on external chat drawer for this flow

### 2. Create Inline AI Response Component
Create `src/components/InlineAIResponse.tsx`:
- Compact card showing AI insight
- Markdown rendering for formatted responses
- Loading skeleton during streaming
- Pillar-colored accent styling

### 3. Update Edge Function System Prompt
Modify `supabase/functions/ai-chat/index.ts`:
- Add a "quick-analysis" mode for inline responses
- Enforce stricter response length (2-3 sentences + bullets)
- Focus on: validating user's observation, referencing specific KPI data, suggesting 1-2 immediate actions

### 4. Create Dedicated Hook for Owner Q&A
Create `src/hooks/useOwnerQA.ts`:
- Specialized hook for the inline Q&A flow
- Manages the focused conversation thread
- Sends the Owner Question + user answer + KPI data to AI
- Returns structured, concise responses

### 5. Keep AI Chat Button for General Questions
The floating AI chat button remains for users who want to ask broader questions not tied to the Owner Question.

## Files to Modify

| File | Changes |
|------|---------|
| `src/components/DashboardColumnCard.tsx` | Add inline Q&A conversation UI |
| `src/components/InlineAIResponse.tsx` | New component for AI response cards |
| `src/hooks/useOwnerQA.ts` | New hook for focused Q&A logic |
| `supabase/functions/ai-chat/index.ts` | Add "inline" mode with stricter brevity |

## Example Interaction

**Owner Question:** "Where is flow breaking down this week?"

**User Answer:** "Projects are getting stuck at the handoff between design and dev."

**AI Response (inline):**
> Your observation aligns with the data: **WIP per coordinator is at 11** (critical, target ≤8), which often indicates handoff bottlenecks. The **22% carryover rate** also suggests work isn't completing within expected cycles.
>
> **Suggested actions:**
> - Limit WIP at the design-dev boundary to 2 items per coordinator
> - Add a daily 10-min sync to unblock handoffs faster

**Follow-up prompt:** "What else could be causing the high carryover?"

## Prompt Engineering for Conciseness

The edge function will include instructions like:
```
When mode is "inline-qa":
- Maximum 3 sentences for the main insight
- Maximum 2 bullet points for actions
- Always reference at least one specific KPI value
- Focus on validating or challenging the user's observation with data
- Do NOT provide general advice - be specific to THIS data
```
