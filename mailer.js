require('dotenv').config();
const { SESClient, SendEmailCommand } = require('@aws-sdk/client-ses');

const ses = new SESClient({ region: 'us-east-1' });

async function sendCostReport(dailyCosts, anomalies, analysis) {
  const spikeWarning = anomalies.spikeDetected
    ? `⚠️ SPIKE DETECTED: $${anomalies.spikeAmount} above average`
    : '✅ No spending spikes detected';

  const message = `
AWS COST WATCHDOG REPORT
========================
Date: ${new Date().toDateString()}

ANOMALY STATUS: ${spikeWarning}

Average Daily Cost: $${anomalies.averageDailyCost}
Latest Day Cost:    $${anomalies.latestDayCost}

---
CLAUDE AI ANALYSIS
---
${analysis}

---
DAILY BREAKDOWN (last 7 days)
---
${dailyCosts.map(d => `${d.date}: $${d.total}`).join('\n')}

---
Stay on top of your AWS costs!
CloudCost Watchdog 🐕
  `;

  await ses.send(new SendEmailCommand({
    Source: process.env.YOUR_EMAIL,
    Destination: { ToAddresses: [process.env.YOUR_EMAIL] },
    Message: {
      Subject: {
        Data: anomalies.spikeDetected
          ? '⚠️ AWS Cost Alert — Spike Detected!'
          : '✅ AWS Daily Cost Report — All Clear'
      },
      Body: { Text: { Data: message } }
    }
  }));

  console.log('📧 Cost report sent to', process.env.YOUR_EMAIL);
}

module.exports = { sendCostReport };