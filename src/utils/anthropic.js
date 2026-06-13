export async function callAnthropicApi(systemPrompt, userMessage) {
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY || localStorage.getItem('ANTHROPIC_API_KEY');

  // For demonstration purposes, if no API key is provided, we simulate a mock response
  // so the user can see the UI without needing a real key.
  if (!apiKey || apiKey === 'your_api_key_here' || apiKey === 'dummy') {
    console.warn("No Anthropic API key found. Returning mock response. Set VITE_ANTHROPIC_API_KEY or localStorage.setItem('ANTHROPIC_API_KEY', 'your-key') to use the real API.");
    return new Promise((resolve) => {
      setTimeout(() => {
        // Return JSON format if it's the score prompt, else text
        if (systemPrompt.includes('JSON')) {
          resolve('{\n  "score": 85,\n  "rationale": "High engagement from a well-qualified source with immediate budget availability.",\n  "action": "Fast-Track"\n}');
        } else if (systemPrompt.includes('health assessment')) {
          resolve("### Partner Health Assessment\nBrightPath Solutions remains a highly engaged Gold-tier partner. Their engagement score is exceptionally high at 95, reflecting strong communication and consistent activity. The revenue trend is robust, driven by steady deal flow.\n\n### Top 2 Risks\n1. **SLA Expectations**: The partner has expressed dissatisfaction with P2 ticket response times.\n2. **Product Adoption**: Delayed onboarding on recent deployments could slow down expansion revenue.\n\n### Recommended Actions\n1. Schedule a dedicated support review session to establish concrete SLA expectations.\n2. Proactively provide the technical documentation they requested regarding API limits to accelerate their current implementations.");
        } else if (systemPrompt.includes('Meeting Overview') || systemPrompt.includes('meeting notes') || systemPrompt.includes('sales assistant')) {
          resolve("## Meeting Overview\nWe reviewed Q3 performance metrics and discussed the partner's overall satisfaction. The partner expressed interest in expanding their footprint but highlighted concerns regarding support responsiveness.\n\n## Key Discussion Points\n- Q3 uptime exceeded 99.9% expectations.\n- Frustration with P2 ticket resolution times over the past month.\n- Preliminary interest in upgrading to the Enterprise tier in Q4.\n\n## Decisions Made\n- NexusIQ will conduct a comprehensive SLA review.\n- BrightPath will provide a prioritized list of their most critical open tickets.\n\n## Action Items\n| Task | Owner | Due Date |\n|---|---|---|\n| Generate and share detailed SLA report | Alex Kim | Friday |\n| Send Enterprise tier pricing proposal | Sales Team | Next Wednesday |\n| Consolidate open P2 tickets | Sarah Connor | EOD Today |\n\n## Stakeholder Sentiment\nCautious - The partner is optimistic about growth but requires reassurance on support reliability before committing to an upgrade.\n\n## Recommended Next Steps\n1. Send the SLA report and schedule a 15-minute follow-up.\n2. Prepare a tailored Enterprise proposal highlighting priority support features.");
        } else {
          resolve("### Key Discussion Points\n- Client is looking to upgrade their legacy CRM system.\n- Budget is approved for Q4.\n- Primary concern is data migration and downtime.\n\n### Action Items\n- [ ] Send technical documentation on our migration tool.\n- [ ] Schedule a deep-dive demo with their engineering lead.\n\n### Stakeholder Sentiment\nPositive and eager. The VP of Sales is a strong champion.\n\n### Recommended Next Steps\nFollow up by Thursday with the requested docs and propose next week for the technical demo.");
        }
      }, 1500);
    });
  }

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'dangerously-allow-browser': 'true'
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      system: systemPrompt,
      messages: [{ role: 'user', content: userMessage }],
    }),
  });

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err?.error?.message || 'API call failed');
  }

  const data = await response.json();
  return data.content[0].text;
}
