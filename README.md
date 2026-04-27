# CloudCost Watchdog 🐕💰

Monitors AWS costs daily, detects spending anomalies and sends Claude AI analysis via email.

## The Problem
AWS bills surprise companies every month. By the time the invoice arrives the damage is done — someone left a NAT Gateway running, forgot to delete an RDS instance, or a Lambda went into an infinite loop.

## What It Does
- Fetches your AWS costs for the last 7 days using Cost Explorer
- Calculates daily averages and detects spending spikes
- Sends findings to Claude AI for FinOps analysis
- Emails a full cost report every morning
- Alerts immediately if spend is 50% above average

## Sample Output
Average daily cost: $0.12
Latest day cost: $0.18
Status: All Clear

Claude recommended:
- Enable Cost Allocation Tags
- Set up AWS Budgets alerts
- Review idle resources weekly

## Tech Stack
- AWS Cost Explorer
- AWS SES
- Claude API (Anthropic)
- Node.js

## Key Concepts Demonstrated
- FinOps and cost optimization
- Anomaly detection
- AWS Well-Architected Cost Pillar
- Serverless monitoring

## Part of my 30 cloud projects in 30 days series
Follow along: https://www.linkedin.com/in/aishatolatunji/