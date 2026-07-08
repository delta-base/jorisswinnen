export type AudienceType = 'executive' | 'delivery' | 'enablement';
export type PillarType = 'project' | 'flow' | 'maturity' | 'value' | 'sales' | 'finance';

export interface QuestionSet {
  title: string;
  questions: string[];
}

// Pillar-specific health score explanation prompts
export const healthScoreQuestions: Record<PillarType, string> = {
  project: 'How is the PROJECT health determined? Explain the RAG indicators for Scope, Budget, Schedule, Resources, and Quality.',
  flow: 'How is the FLOW health score calculated? Explain which KPIs contribute and why.',
  maturity: 'How is the MATURITY health score calculated? Explain which KPIs contribute and why.',
  value: 'How is the VALUE health score calculated? Explain which KPIs contribute and why.',
  sales: 'How is the SALES health score calculated? Explain the BDR, AE, CS, and Funnel Health KPIs.',
  finance: 'How is the FINANCE health score calculated? Explain Cash, P&L, CAPEX/OPEX, Subsidies, and Risk KPIs.',
};

export const audienceQuestions: Record<AudienceType, QuestionSet[]> = {
  executive: [
    {
      title: 'Business Value & Outcomes',
      questions: [
        'Are we creating measurable business value from our investments?',
        'Which KPIs best indicate progress toward strategic goals?',
        'Where is value leakage occurring across the portfolio?',
        'What outcomes are at risk if trends continue unchanged?',
      ],
    },
    {
      title: 'Stakeholders & Confidence',
      questions: [
        'Where is stakeholder confidence eroding, and why?',
        'Which relationships represent the highest strategic risk?',
        'How well does delivery align with executive expectations?',
        'What would materially improve stakeholder trust this quarter?',
      ],
    },
    {
      title: 'Performance & Risk',
      questions: [
        'Which performance trends pose the greatest business risk?',
        'Where are we exposed due to persistent SLA or quality issues?',
        'What risks are not visible in headline KPIs?',
        'What decisions are required now to prevent future impact?',
      ],
    },
    {
      title: 'Investment & Prioritization',
      questions: [
        'Are we funding the right initiatives at the right level?',
        'Where should we reallocate resources to maximize returns?',
        'Which initiatives should be accelerated, paused, or stopped?',
        'What trade-offs must we make to improve overall performance?',
      ],
    },
    {
      title: 'Direction & Accountability',
      questions: [
        'What should leadership focus on in the next 90 days?',
        'Where do we need clearer ownership or accountability?',
        'What decisions are we delaying that are hurting performance?',
        'How will we know if interventions are working?',
      ],
    },
  ],
  delivery: [
    {
      title: 'Day-to-Day Performance',
      questions: [
        'Which KPIs are we consistently missing, and why?',
        'Where is work taking longer than expected?',
        'What patterns do we see in rework or defects?',
        'Which issues are within our control to fix quickly?',
      ],
    },
    {
      title: 'Stakeholder Experience',
      questions: [
        'Where are stakeholders most dissatisfied with delivery?',
        'What feedback do we keep hearing but haven\'t addressed?',
        'Which handoffs cause the most friction?',
        'What would most improve the stakeholder experience right now?',
      ],
    },
    {
      title: 'Process & Flow',
      questions: [
        'Where are bottlenecks slowing progress?',
        'Which steps add little value but consume time?',
        'Where do SLAs break down in practice?',
        'What small changes could improve flow immediately?',
      ],
    },
    {
      title: 'Quality & Reliability',
      questions: [
        'Where are errors, defects, or delays recurring?',
        'What\'s driving last-minute firefighting?',
        'Which quality issues are predictable but unmanaged?',
        'How can we prevent the same problems from repeating?',
      ],
    },
    {
      title: 'Improvement & Ownership',
      questions: [
        'What\'s the single biggest improvement we could make this sprint/month?',
        'Where do we need clearer ownership or decisions?',
        'What support or decisions do we need from leadership?',
        'How will we measure whether changes actually worked?',
      ],
    },
  ],
  enablement: [
    {
      title: 'Business Value & Outcomes',
      questions: [
        'How directly are improvements in ramp time and rep confidence translating into revenue growth or win rates?',
        'Which content and playbook usage patterns correlate most strongly with sales cycle efficiency?',
        'Where along the sales motion (prospecting → qualification → closing) do we see the biggest value leakage?',
        'Are enablement efforts reducing time‑to‑first‑deal and driving consistent attainment across cohorts?',
      ],
    },
    {
      title: 'Stakeholders & Confidence',
      questions: [
        'Do sales leaders and frontline managers trust the reported enablement impact metrics (e.g., ramp time, confidence scores)?',
        'Which stakeholder groups—sales, marketing, or product—show declining confidence in enablement outcomes, and what\'s driving that?',
        'How clearly are sellers linking enablement initiatives to their individual success or quota performance?',
        'What evidence would strengthen executive and field confidence in enablement ROI this quarter?',
      ],
    },
    {
      title: 'Performance & Risk',
      questions: [
        'Where does lagging content or playbook adoption signal rep performance risk?',
        'Which territories or roles show persistent underperformance despite enablement investments?',
        'Are shifts in ramp‑time or usage metrics signaling future pipeline or forecast risk?',
        'What systemic performance barriers (tools, processes, training gaps) are slowing motion through the funnel?',
      ],
    },
    {
      title: 'Investment & Prioritization',
      questions: [
        'Are we over‑ or under‑investing in areas that most influence ramp time and confidence uplift?',
        'Which enablement programs deliver measurable impact on conversion rates or deal velocity, and merit acceleration?',
        'Where is content production or training effort misaligned with actual usage or field adoption?',
        'What trade‑offs should we make to balance faster onboarding vs. deeper mastery across the sales cycle?',
      ],
    },
    {
      title: 'Direction & Accountability',
      questions: [
        'What executive decisions will most shorten rep ramp time in the next quarter?',
        'Where is ownership unclear between enablement, sales ops, and marketing in improving confidence and adoption KPIs?',
        'What interventions are in place to validate whether reduced ramp time is sustainable over multiple cohorts?',
        'How will we know that behavior change (not just compliance metrics) is taking root across the revenue organization?',
      ],
    },
  ],
};

export const audienceLabels: Record<AudienceType, string> = {
  executive: 'Executives',
  delivery: 'Delivery Teams',
  enablement: 'Enablement Manager',
};
