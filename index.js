require('dotenv').config();
const { getDailyCosts, detectAnomalies } = require('./costs');
const { analyzeCosts } = require('./analyzer');
const { sendCostReport } = require('./mailer');

async function run() {
  console.log('💰 CloudCost Watchdog');
  console.log('=====================\n');

  // Step 1 — Get costs
  console.log('Step 1: Fetching your AWS costs for the last 7 days...');
  const dailyCosts = await getDailyCosts();

  dailyCosts.forEach(day => {
    console.log(`${day.date}: $${day.total}`);
  });

  // Step 2 — Detect anomalies
  console.log('\nStep 2: Checking for spending anomalies...');
  const anomalies = await detectAnomalies(dailyCosts);

  console.log(`Average daily cost: $${anomalies.averageDailyCost}`);
  console.log(`Latest day cost: $${anomalies.latestDayCost}`);

  if (anomalies.spikeDetected) {
    console.log(`⚠️ SPIKE DETECTED: $${anomalies.spikeAmount} above average`);
  } else {
    console.log('✅ No spending spikes detected');
  }

  // Step 3 — Analyze with Claude
  console.log('\nStep 3: Sending to Claude AI for analysis...');
  const analysis = await analyzeCosts(dailyCosts, anomalies);

  console.log('\n=============================');
  console.log('🤖 CLAUDE COST ANALYSIS');
  console.log('=============================\n');
  console.log(analysis);

  // Step 4 — Send email report
  console.log('\nStep 4: Sending email report...');
  await sendCostReport(dailyCosts, anomalies, analysis);

  console.log('\n✅ CloudCost Watchdog complete!');
}

run().catch(console.error);