import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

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

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages, dashboardContext } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return new Response(
        JSON.stringify({ error: "Messages array is required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    // Build system prompt with dashboard context
    const contextualSystemPrompt = `${SYSTEM_PROMPT}

## Current Dashboard Data:
${dashboardContext || "No dashboard context provided."}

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
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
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
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
