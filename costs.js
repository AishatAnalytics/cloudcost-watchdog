require('dotenv').config();
const { CostExplorerClient, GetCostAndUsageCommand } = require('@aws-sdk/client-cost-explorer');

const client = new CostExplorerClient({ region: 'us-east-1' });

function getDateRange() {
  const end = new Date();
  const start = new Date();
  start.setDate(start.getDate() - 7);

  return {
    start: start.toISOString().split('T')[0],
    end: end.toISOString().split('T')[0]
  };
}

async function getDailyCosts() {
  const { start, end } = getDateRange();
  console.log(`Fetching costs from ${start} to ${end}...\n`);

  const command = new GetCostAndUsageCommand({
    TimePeriod: { Start: start, End: end },
    Granularity: 'DAILY',
    Metrics: ['UnblendedCost'],
    GroupBy: [{ Type: 'DIMENSION', Key: 'SERVICE' }]
  });

  const response = await client.send(command);

  const dailyCosts = response.ResultsByTime.map(day => {
    const date = day.TimePeriod.Start;
    const services = day.Groups.map(group => ({
      service: group.Keys[0],
      cost: parseFloat(group.Metrics.UnblendedCost.Amount).toFixed(4)
    })).filter(s => parseFloat(s.cost) > 0);

    const total = services.reduce((sum, s) => sum + parseFloat(s.cost), 0);

    return { date, services, total: total.toFixed(4) };
  });

  return dailyCosts;
}

async function detectAnomalies(dailyCosts) {
  const totals = dailyCosts.map(d => parseFloat(d.total));
  const avg = totals.reduce((a, b) => a + b, 0) / totals.length;
  const latest = totals[totals.length - 1];
  const spike = latest > avg * 1.5;

  return {
    averageDailyCost: avg.toFixed(4),
    latestDayCost: latest.toFixed(4),
    spikeDetected: spike,
    spikeAmount: spike ? (latest - avg).toFixed(4) : 0
  };
}

module.exports = { getDailyCosts, detectAnomalies };