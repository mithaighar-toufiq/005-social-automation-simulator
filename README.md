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
