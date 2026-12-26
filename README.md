<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:050807,50:0a2e22,100:2dffb3&height=220&section=header&text=005%20SOCIAL%20AUTOMATION%20SIMULATOR%20%E2%80%94%20INTERMEDIATE&fontSize=52&fontColor=ffffff&animation=fadeIn&fontAlignY=38&desc=A%20local%20simulation%20of%20a%20social-media%20post%20scheduler&descAlignY=60&descSize=16" width="100%"/>

[![Typing SVG](https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=700&size=20&duration=2200&pause=600&color=2DFFB3&center=true&vCenter=true&width=760&lines=Compose%20simulated%20posts%20for%20three%20fictional%20platforms%2C%20each%20;Schedule%20posts%20in%20simulated%20time%20%28minutes%20from%20the%20simulated;Simulated%20clock%20with%20run%2Fpause%2C%20speed%20control%2C%20and%20%22advance%20)](https://github.com/mithaighar-toufiq/005-social-automation-simulator)

![Language](https://img.shields.io/badge/Web-2dffb3?style=for-the-badge)
![Stars](https://img.shields.io/github/stars/mithaighar-toufiq/005-social-automation-simulator?style=for-the-badge&color=ffd700)
![Built by](https://img.shields.io/badge/Built%20by-MITHAIGHAR%20TOUFIQ-black?style=for-the-badge)

</div>

---

A local simulation of a social-media post scheduler

## Features

| Feature | Details |
|---|---|
| **Feature** | Compose simulated posts for three fictional platforms, each with its own character limit and live counter |
| **Feature** | Schedule posts in simulated time (minutes from the simulated clock, up to 7 days) |
| **Feature** | Simulated clock with run/pause, speed control, and "advance 30 min" |
| **Feature** | Queue with statuses (queued / posted-simulated / cancelled), post-now (simulated), cancel, delete |
| **Feature** | Search + status/platform filters, summary stats, and a timestamped simulation log |
| **Feature** | Deterministic simulated engagement (likes/comments/shares) generated locally from the post text |
| **Feature** | Validation with clear errors (empty text, over-limit text, bad delay) |
| **Feature** | Persists queue/log/clock in localStorage only |

## How It Works

```mermaid
flowchart LR
    A[User] --> B[005 Social Automation Simulator — Intermediate]
    B --> C[Core Features]
    C --> D[Result]
```

---

## Project Details

# #005 Social Automation Simulator — Intermediate

A **local SIMULATION** of how a social-media post scheduler/queue works. It never connects to any social network, never logs in, and never posts anything real. Every "posted" result and engagement number is simulated on-device.

## Features
- Compose simulated posts for three fictional platforms, each with its own character limit and live counter
- Schedule posts in simulated time (minutes from the simulated clock, up to 7 days)
- Simulated clock with run/pause, speed control, and "advance 30 min"
- Queue with statuses (queued / posted-simulated / cancelled), post-now (simulated), cancel, delete
- Search + status/platform filters, summary stats, and a timestamped simulation log
- Deterministic simulated engagement (likes/comments/shares) generated locally from the post text
- Validation with clear errors (empty text, over-limit text, bad delay)
- Persists queue/log/clock in `localStorage` only

## How to run
Open `index.html` in any browser (double-click). No server, install, account, or internet needed.

## Tech
Single self-contained HTML file: inline CSS and vanilla JavaScript, inline SVG logo. No external fonts, images, libraries, or APIs.

## Honest limits
- This is a simulator for learning queue/scheduling concepts. It performs **no real automation** and has no connection to Instagram, X, LinkedIn, or any other service.
- Platform names and engagement numbers are fictional/simulated.

Built by MITHAIGHAR TOUFIQ

---

<div align="center">

### Built by MITHAIGHAR TOUFIQ

Founder, TOUSI — Agentic AI Ecosystem

[GitHub](https://github.com/mithaighar-toufiq) · [X](https://x.com/Toufiq_ts)

</div>
