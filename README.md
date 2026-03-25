# water-guardian
🌊 AI-powered groundwater monitoring platform for Kazakhstan — interactive risk map, citizen science reporting &amp; school leaderboard
# 💧 WaterID Guardian

> Water Innovation Hackathon 2026 · Digital Solutions Track · Kazakhstan

An AI-powered web platform for real-time groundwater monitoring across Kazakhstan. 
Built for school students and college youth to track water quality risks, 
report issues, and compete in water conservation challenges.

## 🗺 Features

- **Interactive Risk Map** — 12 regions color-coded by contamination level (red = critical, green = safe). Click any region for detailed data and solutions
- **AI Advisor** — Claude AI generates real-time water safety recommendations per region in Russian
- **Citizen Science** — Students submit field observations that update the map
- **National Leaderboard** — Schools compete across Kazakhstan for water conservation points
- **Impact Tracker** — Personal stats: reports sent, liters saved, zones improved

## 🚨 Problem

In southern Kazakhstan (Zhambyl, Turkestan oblasts):
- Only 36% of villages have centralized water supply
- 57.3% of rural residents rely on wells and boreholes
- TDS levels reach 1970 mg/L (norm: 1000 mg/L)
- Sulfates at 602 mg/L — 1.5× above safe limits
- Groundwater depleted by 40% over 10 years
- Government data (Water Base) is closed to the public

## 🎯 Target Audience

Primary: School students (grades 7–12) and college students (years 1–2)  
Secondary: Rural farmers and local communities in southern Kazakhstan

## 🛠 Tech Stack

- **Frontend** — Vanilla HTML/CSS/JS, deployed as static site
- **AI Backend** — Vercel serverless function → Anthropic Claude API
- **Data Sources** — MDPI scientific studies (Zhambyl 2024), NASA GRACE, data.egov.kz
- **Deployment** — Vercel (free tier)

## 🚀 Deploy Your Own

1. Fork this repo
2. Go to [vercel.com](https://vercel.com) → Import project
3. Add environment variable: `ANTHROPIC_API_KEY` = your key from [console.anthropic.com](https://console.anthropic.com)
4. Deploy — done

## 📊 Data Sources

- MDPI Sustainability Journal — Zhambyl groundwater study (2024), 97 boreholes sampled
- NASA GRACE/GRACE-FO — groundwater depletion satellite data
- data.egov.kz — official Kazakhstan open data portal
- World Bank Kazakhstan Water Reports (2024–2025)

## 🏆 Hackathon

Built for **Water Innovation Hackathon 2026** at Miras School, Almaty.  
Submission deadline: April 5, 2026 · Final pitch: April 12, 2026

## 🎯 SDG Alignment

- **SDG 6** — Clean Water and Sanitation  
- **SDG 12** — Responsible Consumption  
- **SDG 13** — Climate Action

---

*Made with 💧 by [your team name] · Kazakhstan*
