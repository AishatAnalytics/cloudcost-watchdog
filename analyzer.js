require('dotenv').config();
const Anthropic = require('@anthropic-ai/sdk');
const client = new Anthropic();

async function analyzeCosts(dailyCosts, anomalies) {
  const prompt = `
You are an AWS FinOps expert. Analyze this AWS cost data and provide actionable insights.

DAILY COSTS (last 7 days):
${JSON.stringify(dailyCosts, null, 2)}

ANOMALY DETECTION:
${JSON.stringify(anomalies, null, 2)}

Provide:
1. A brief summary of spending patterns
2. Which services are costing the most
3. Any concerning trends or spikes
4. 3 specific recommendations to reduce costs
5. Overall risk level: LOW, MEDIUM or HIGH

Be specific with dollar amounts. Keep response under 300 words.
Format clearly with sections.
  `;

  const message = await client.messages.create({
    model: 'claude-opus-4-5',
    max_tokens: 400,
    messages: [{ role: 'user', content: prompt }]
  });

  return message.content[0].text;
}

module.exports = { analyzeCosts };