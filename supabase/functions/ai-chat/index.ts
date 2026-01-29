import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version, x-session-token",
};

// Simple in-memory session store with expiry
// Sessions are valid for 30 minutes and allow limited requests
const sessionStore = new Map<string, { createdAt: number; requestCount: number }>();
const SESSION_TTL = 30 * 60 * 1000; // 30 minutes
const MAX_REQUESTS_PER_SESSION = 50; // Max requests per session

// Clean up expired sessions periodically
function cleanupExpiredSessions() {
  const now = Date.now();
  for (const [token, session] of sessionStore.entries()) {
    if (now - session.createdAt > SESSION_TTL) {
      sessionStore.delete(token);
    }
  }
}

// Generate a cryptographically secure session token
function generateSessionToken(): string {
  const array = new Uint8Array(32);
  crypto.getRandomValues(array);
  return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
}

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

serve(async (req) => {
  // Clean up expired sessions on each request
  cleanupExpiredSessions();

  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const sessionToken = req.headers.get("x-session-token");
    
    // If no session token provided, create a new session and return the token
    if (!sessionToken) {
      const newToken = generateSessionToken();
      sessionStore.set(newToken, { createdAt: Date.now(), requestCount: 0 });
      
      return new Response(
        JSON.stringify({ sessionToken: newToken }),
        { 
          status: 200, 
          headers: { ...corsHeaders, "Content-Type": "application/json" } 
        }
      );
    }
    
    // Validate existing session token
    const session = sessionStore.get(sessionToken);
    if (!session) {
      return new Response(
        JSON.stringify({ error: "Invalid or expired session. Please refresh the page." }),
        { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }
    
    // Check if session is expired
    if (Date.now() - session.createdAt > SESSION_TTL) {
      sessionStore.delete(sessionToken);
      return new Response(
        JSON.stringify({ error: "Session expired. Please refresh the page." }),
        { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }
    
    // Check request limit
    if (session.requestCount >= MAX_REQUESTS_PER_SESSION) {
      return new Response(
        JSON.stringify({ error: "Request limit reached for this session. Please refresh the page." }),
        { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }
    
    // Increment request count
    session.requestCount++;
    sessionStore.set(sessionToken, session);

    const { messages, dashboardContext, mode, ownerQuestion, pillar } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return new Response(
        JSON.stringify({ error: "Messages array is required" }),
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

    // Build system prompt with dashboard context
    let contextualSystemPrompt = `${basePrompt}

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
