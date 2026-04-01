TechFlow NexCore — Enterprise AI Dashboard
SAIES — Society for AI in Enterprise Systems
Track: React Dashboard & Live AI Integration
Lead: Lizzie
Organization: Society-of-AI-in-Enterprise-Systems

What This Project Does
A production-grade enterprise intelligence dashboard built in React with a live Claude API integration. Visualizes 5,000 transactions, 23 B2B customers, and 26 products from the TechFlow NexCore v2 dataset — and lets users ask an AI analyst questions about the data in real time.
This is the flagship public-facing demo for SAIES, deployed on the website to showcase the org's technical capability to corridor companies and partners.

The Problem It Solves
Enterprise data is locked in spreadsheets that nobody can interact with. This dashboard makes TechFlow's full financial and operational dataset explorable through clean visualizations and conversational AI — the same pattern used by enterprise BI tools like Tableau, Power BI, and Palantir, but built from scratch with live LLM integration.

Features
6 Dashboard Tabs
TabWhat It ShowsOverviewRevenue, profit, orders summary with monthly trend chartsCustomersFull customer table — segment, country, revenue, risk score, avg days to payProductsProduct performance by category — revenue, margin, units, discount analysisAR & PaymentsPayment distribution, days-from-due analysis, late payment patternsAudit FlagsException flags pulled from transaction dataAI AnalystLive Claude API chat — ask any question about the dataset
Live Claude API Integration
The AI Analyst tab connects directly to Claude. Users type a question, Claude receives the dataset context, and responds with specific data-backed insights in real time. No hallucination — the model is grounded on the actual numbers.
Example queries:

"Which customers are highest risk and why?"
"What's driving the June revenue spike?"
"Which product category has the best margin?"


Tech Stack

React — component architecture, hooks (useState, useEffect, useRef, useMemo)
Recharts — AreaChart, BarChart, LineChart, ScatterChart, PieChart
Claude API — claude-sonnet-4-20250514 via Anthropic /v1/messages
IBM Plex Mono — design system font
TechFlow NexCore v2 — 5,000 transactions, 23 customers, 26 products


Dataset
EntityRecordsKey FieldsCustomers23Segment, city, country, credit limit, revenue, avg days late, late %Products26Category, revenue, profit, units, margin, avg discountMonthly12 monthsRevenue, profit, orders by monthPayment dist.Transaction levelDays from due (negative = early, positive = late)

Files
FileDescriptiontechflow_nexcore_v2.jsxCurrent version — full dashboard with Claude API integrationtechflow_dashboard_v1.jsxOriginal version — archived for reference

Project Status
MilestoneStatusDataset integration (TechFlow NexCore v2)✅ CompleteOverview tab — revenue & profit charts✅ CompleteCustomers tab — risk scoring table✅ CompleteProducts tab — category performance✅ CompleteAR & Payments tab✅ CompleteAudit Flags tab✅ CompleteAI Analyst tab — live Claude API✅ CompleteVercel deployment🔄 In progressSAIES website integration🔄 In progress

How to Run Locally
bash# Clone the repo
git clone https://github.com/Society-of-AI-in-Enterprise-Systems/react-dashboard
cd react-dashboard

# Install dependencies
npm install

# Run dev server
npm run dev
The Claude API is called client-side via the Anthropic /v1/messages endpoint. No backend required.

Connection to SAIES Research
This dashboard is the visual layer on top of the TechFlow NexCore v2 dataset used across all SAIES tracks. It demonstrates how enterprise data becomes interactive and AI-queryable — one component of the broader SAIES research paper:

"Using AI as a Judge to Evaluate the Process of Getting Messy SMB Data AI-Ready"


Maintainer
Lizzie — React Dashboard & AI Integration Track
SAIES, Cal State LA
Advisor: Dr. Ming Wang, CIS Department Chair
