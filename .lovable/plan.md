
# AI-Powered Dashboard Q&A Enhancement

## Overview
Add an intelligent AI assistant to the PMO Health Cockpit that can answer questions about KPI data, provide insights on trends, and offer recommendations based on the current dashboard metrics. The AI will have full context of all pillar data (FLOW, MATURITY, VALUE) and can provide actionable guidance.

## User Experience

### AI Chat Interface
- A floating **"Ask AI" button** in the bottom-right corner of each pillar page
- Opens a **slide-out chat drawer** with conversation history
- Pre-populated **suggested questions** based on the current pillar's data
- **Streaming responses** for real-time feedback
- **Markdown rendering** for formatted AI responses with lists, bold text, etc.

### Contextual Intelligence
The AI will have access to:
- All KPI data (targets, actuals, trends, statuses)
- Current pillar context (which page the user is viewing)
- Owner questions and their purpose
- Historical conversation within the session

### Example Interactions
- *"Why is WIP per coordinator critical?"* → AI explains the impact and suggests remediation
- *"What should I prioritize this week?"* → AI analyzes all warning/critical KPIs and ranks them
- *"How can we improve on-time delivery?"* → AI provides Lean/TOC-aligned recommendations

## Technical Implementation

### 1. Enable Lovable Cloud
Before implementing, Lovable Cloud needs to be enabled to deploy edge functions.

### 2. Create Edge Function
**File: `supabase/functions/ai-chat/index.ts`**

An edge function that:
- Receives the user's question and current dashboard context
- Constructs a system prompt with all KPI data formatted for the LLM
- Streams responses from Lovable AI (using `google/gemini-3-flash-preview`)
- Handles CORS and error cases (429 rate limits, 402 payment required)

The system prompt will include:
- Role as a PMO/Lean/TOC expert
- Full KPI data in structured format
- Instructions to be concise, actionable, and exec-friendly

### 3. Create AI Chat Components

**`src/components/AIChatButton.tsx`**
- Floating action button with sparkle/AI icon
- Positioned in bottom-right corner
- Subtle pulse animation to encourage usage

**`src/components/AIChatDrawer.tsx`**
- Sheet/drawer component that slides in from the right
- Chat message list with user/assistant styling
- Input field with send button
- Loading states during streaming
- Suggested question chips

**`src/hooks/useAIChat.ts`**
- Custom hook managing:
  - Message state (conversation history)
  - Streaming logic with SSE parsing
  - Loading/error states
  - Context preparation (formatting KPI data for the prompt)

### 4. Integrate with Pillar Pages

Update `PillarPageLayout.tsx` to include:
- The `AIChatButton` component
- Pass current pillar context to the chat

### 5. Update Configuration

**`supabase/config.toml`**
- Add the new `ai-chat` function configuration
- Set `verify_jwt = false` for public access

## Files to Create

| File | Purpose |
|------|---------|
| `supabase/config.toml` | Supabase configuration |
| `supabase/functions/ai-chat/index.ts` | Edge function for AI completions |
| `src/components/AIChatButton.tsx` | Floating button to open chat |
| `src/components/AIChatDrawer.tsx` | Chat interface drawer |
| `src/hooks/useAIChat.ts` | Chat state and streaming logic |
| `src/lib/formatDashboardContext.ts` | Helper to format KPI data for AI context |

## Files to Modify

| File | Changes |
|------|---------|
| `src/components/PillarPageLayout.tsx` | Add AI chat button and drawer |
| `package.json` | Add `react-markdown` dependency |

## Suggested Questions by Pillar

### FLOW
- "Where is flow breaking down and why?"
- "How can we reduce WIP per coordinator?"
- "What's causing the carryover rate issue?"

### MATURITY
- "Is our team capacity growing or shrinking?"
- "Which skills should we prioritize developing?"
- "How healthy is our improvement velocity?"

### VALUE
- "Are we delivering business value effectively?"
- "What's driving stakeholder satisfaction gaps?"
- "How can we improve SLA compliance?"

## Security & Best Practices
- All AI calls go through the edge function (never expose API key to client)
- Input validation on user messages
- Rate limit handling with user-friendly error messages
- Conversation stays in-memory (session-only, no persistence needed initially)
