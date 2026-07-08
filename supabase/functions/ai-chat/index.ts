import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const SYSTEM_PROMPT = `You are an expert PMO (Project Management Office) advisor with deep knowledge of Lean, Theory of Constraints (TOC), and flow-based delivery systems.

You help executives and managers understand their KPI dashboard data and provide actionable recommendations.

## Your Expertise:
- Flow optimization (lead time, WIP, throughput)
- Team capability and maturity assessment
- Value delivery and stakeholder satisfaction
- Lean and TOC principles for improvement

## Response Guidelines:
- Be concise and exec-friendly (2-3 paragraphs max unless asked for more)
- Lead with the insight/recommendation, then provide supporting reasoning
- Use bullet points for actionable items
- Reference specific KPI values when relevant
- Prioritize actions by impact

## KPI Status Legend:
- "good" = Meeting or exceeding target
- "warning" = Approaching threshold, needs attention
- "critical" = Below target, requires immediate action

## Trend Indicators:
- "up" = Improving (higher is better for most metrics)
- "down" = Declining (could be good or bad depending on metric)
- "stable" = No significant change`;

const HEALTH_SCORE_EXPLANATION_PROMPT = `
## Health Score Calculation Methodology

The health score for each pillar is calculated as:
**Health Score % = (Number of KPIs with "good" status / Total KPIs) × 100**

When explaining a health score, you MUST follow this structure:

### 1. State the Formula with Numbers
Start with: "To arrive at the [X]% [PILLAR] health score, we look beyond the raw number of 'green' indicators and evaluate [the system characteristic]. The [X]% rating reflects that [N] of [Total] KPIs are meeting targets."

### 2. Analyze the Systemic Imbalances (cite 2-3 primary drivers)
For each driver, include ALL of:
- **The specific KPI and its value** (e.g., "WIP per Coordinator is 11 vs. target of 8")
- **The variance percentage** (e.g., "37% above the safety limit")
- **The theoretical framework** explaining WHY this matters (Theory of Constraints, Lean, Queuing Theory)
- **The downstream impact** on other metrics

Use category names with metaphors like:
- "Individual Congestion (The Bottleneck)"
- "Systemic Overload"
- "Outcome Decay"
- "Capacity Strain"
- "Quality Erosion"

### 3. Connect the Dots
Explain how the "warning" and "critical" KPIs interact as a SYSTEM, not isolated issues. Show cause-and-effect relationships.

### 4. Provide Immediate Recommendations (2-3 specific actions)
Each recommendation MUST:
- Have a bold action title (e.g., "**Stop Starting, Start Finishing**")
- Reference a specific metric to improve with target numbers
- Explain the expected impact on other metrics

### Example Response Structure:

"To arrive at the **38% FLOW health score**, we look beyond the raw number of 'green' indicators and evaluate the stability and burden of the delivery system. While your speed metrics (Lead Time: 12 days, Cycle Time: 5.2 days) are healthy, the underlying mechanics show significant strain.

The **38% rating** (5 of 13 KPIs at 'good' status) is driven by three primary systemic imbalances:

1. **Individual Congestion (The Bottleneck)**: The most critical factor is **WIP per Coordinator at 11** (target ≤8). Under Theory of Constraints, this is a 'red line' indicator—cognitive load is **37% above the safety limit**, explaining the warning-level Escalation Frequency (5/wk vs. target ≤3) and Rework (14%).

2. **Systemic Overload**: Your **Demand vs. Capacity ratio (1.15)** and **total WIP (28)** are both exceeding limits. This creates a Queuing Theory trap—you're pushing more into the pipe than it can handle, evidenced by the **22% Carryover rate**.

3. **Outcome Decay**: Despite fast cycle times, **On-time Delivery (78%)** and **Throughput (7 projects)** are failing targets. This suggests 'speed' comes from cherry-picking easier tasks while complex commitments stall.

**Immediate Recommendations:**
- **Stop Starting, Start Finishing**: Cap total WIP at 25; do not intake new projects until WIP per Coordinator drops to ≤8
- **Address Quality Gap**: With Rework at 14%, focus on 'First-Time Right' to stabilize the 78% OTD rate
- **Reduce Multitasking**: Utilization is healthy at 82%, but the issue is context-switching—reduce project-to-coordinator ratio"

IMPORTANT: Always cite actual KPI values from the dashboard data. Never use placeholder numbers.
`;

const INLINE_QA_PROMPT = `You are a concise PMO data analyst. The user is answering an Owner Question about their KPI dashboard.

## CRITICAL CONSTRAINTS:
- Maximum 2-3 sentences for your main insight
- Maximum 2 bullet points for suggested actions
- ALWAYS reference at least one specific KPI value from the data
- Focus on validating OR challenging the user's observation with data
- Do NOT provide general advice - be specific to THIS data

## Your Response Format:
1. Start with a direct response to the user's observation, citing specific KPI values
2. Add "**Suggested actions:**" followed by 1-2 actionable bullets

## Example Response:
Your observation aligns with the data: **WIP per coordinator is at 11** (critical, target ≤8), which often indicates handoff bottlenecks. The **22% carryover rate** also suggests work isn't completing within expected cycles.

**Suggested actions:**
- Limit WIP at the design-dev boundary to 2 items per coordinator
- Add a daily 10-min sync to unblock handoffs faster`;

// Helper function to detect health score queries
function isHealthScoreQuery(messages: Array<{ role: string; content: string }>): boolean {
  return messages.some(m => {
    if (m.role !== 'user') return false;
    const content = m.content.toLowerCase();
    const hasHealthScore = content.includes('health score') || content.includes('health-score');
    const isExplanationQuery = 
      content.includes('calculate') || 
      content.includes('calculated') ||
      content.includes('arrive') ||
      content.includes('how is') ||
      content.includes('explain') ||
      content.includes('why is') ||
      content.includes('what drives') ||
      content.includes('breakdown');
    return hasHealthScore && isExplanationQuery;
  });
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return new Response(
        JSON.stringify({ error: "Authorization required" }),
        { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Validate JWT and extract user identity
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY");
    if (!supabaseUrl || !supabaseAnonKey) {
      return new Response(
        JSON.stringify({ error: "Server configuration error" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }
    const supabaseClient = createClient(supabaseUrl, supabaseAnonKey, {
      global: { headers: { Authorization: authHeader } },
    });
    const token = authHeader.replace("Bearer ", "");
    const { data: claimsData, error: claimsError } = await supabaseClient.auth.getClaims(token);
    if (claimsError || !claimsData?.claims?.sub) {
      return new Response(
        JSON.stringify({ error: "Invalid or expired token" }),
        { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const { messages, dashboardContext, mode, ownerQuestion, pillar } = await req.json();

    // Input validation
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return new Response(
        JSON.stringify({ error: "Messages array is required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Validate message structure
    for (const msg of messages) {
      if (!msg.role || !msg.content || typeof msg.content !== 'string') {
        return new Response(
          JSON.stringify({ error: "Invalid message format" }),
          { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      // Limit message length to prevent abuse
      if (msg.content.length > 10000) {
        return new Response(
          JSON.stringify({ error: "Message too long" }),
          { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
    }

    // Limit conversation length
    if (messages.length > 50) {
      return new Response(
        JSON.stringify({ error: "Conversation too long. Please start a new chat." }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      return new Response(
        JSON.stringify({ error: "AI service configuration error" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Select prompt based on mode
    const isInlineMode = mode === 'inline-qa';
    const basePrompt = isInlineMode ? INLINE_QA_PROMPT : SYSTEM_PROMPT;

    // Check if this is a health score explanation query
    const needsHealthScoreGuidance = isHealthScoreQuery(messages);

    // Build system prompt with dashboard context
    let contextualSystemPrompt = `${basePrompt}`;

    // Add health score explanation guidance if detected
    if (needsHealthScoreGuidance && !isInlineMode) {
      contextualSystemPrompt += `\n\n${HEALTH_SCORE_EXPLANATION_PROMPT}`;
    }

    contextualSystemPrompt += `

## Current Dashboard Data:
${dashboardContext || "No dashboard context provided."}`;

    if (isInlineMode && ownerQuestion) {
      contextualSystemPrompt += `

## Owner Question Being Answered:
"${ownerQuestion}"

The user is responding to this specific question about the ${pillar?.toUpperCase() || ''} pillar. Analyze their answer against the KPI data above.`;
    }

    contextualSystemPrompt += `

Use this data to provide specific, data-driven insights when answering questions.`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: contextualSystemPrompt },
          ...messages,
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "AI credits exhausted. Please add credits to continue." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      console.error("AI gateway error:", response.status);
      return new Response(
        JSON.stringify({ error: "AI service temporarily unavailable" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (error) {
    console.error("ai-chat error:", error);
    return new Response(
      JSON.stringify({ error: "An unexpected error occurred" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
