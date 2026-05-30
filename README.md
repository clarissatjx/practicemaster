# practicemaster

A Ticketmaster clone built in React + Tailwind CSS for practising the BTS concert ticket-buying flow before the real sale opens.

The goal is to build speed and muscle memory — rehearse every click, every screen, every interstitial so nothing surprises you on the day.

## What it simulates

The full Ticketmaster Singapore purchase flow:

1. **Home** — browse events, find the BTS listing
2. **Event page** — read details, pick a date; countdown to sale start (3 Jun 2026, 12:00 pm)
3. **Lobby** — pre-sale holding screen
4. **Waiting room** — 15-minute countdown before the queue opens
5. **Smart Queue** — animated position counter, tips carousel; at position 0 prompts you to choose difficulty (Easy / Medium / Hard) before advancing to seats
6. **Seat selection** — enter ARMY membership code, then pick your section on the interactive National Stadium map
7. **CAPTCHA** — bot-check with canvas-drawn code + T&C acknowledgement
8. **Securing seats** — "please wait" spinner with auto-advance
9. **Confirmation** — order review, delivery method, Secure Ticket, event partners
10. **Payment** — contact details, order summary, pay button
11. **Finish** — congrats screen showing tickets secured and total time taken

## Speed simulation

Choose your difficulty at the end of the queue. Three timed scenarios then kick in during seat selection and checkout. If you're too slow, a "sold out" or "E0004" popup appears and you're sent back to restart.

| Step | You must… | Easy | Medium | Hard |
|------|-----------|------|--------|------|
| Seat map shown | Click a section | 15 s | 10 s | 5 s |
| Ticket panel loaded | Pick quantity + click Best Available | 15 s | 10 s | 5 s |
| CAPTCHA page | Enter code, tick T&Cs, click Submit | 15 s | 10 s | 5 s |

Your **total time** from when the seat selection page loads to when you click Pay is shown on the Finish page.

## Ticket types

- **VIP sections** (floor PA/PB/PC/PD) → VIP ticket at **$388** with soundcheck party + lanyard + gift
- **All other sections** (CAT 1–6, bowl) → Standard ticket at the section's base price

Booking fee: **$20** per ticket for tickets ≥ $300, **$10** per ticket for tickets < $300.

## Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS v3
- React Router DOM v6 (HashRouter — works without a server)

## Running it

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser. All routes use `#/` prefix so the app also works when opened directly as a file.

```bash
npm run build    # production build → dist/
npm run preview  # serve the production build locally
```

## Sale date

General sale opens **Wednesday 3 June 2026, 12:00 pm** (SGT). The event page countdown ticks toward this date.

## Why

BTS concert tickets in Singapore sell out in minutes. This project exists to make sure the clicks are automatic when it counts.
