---
title: We were charging users for our own errors
summary: In an ML mineral identification app, free scans barely covered the number users needed before starting a trial, and failed or cancelled scans still counted. I found this in a flow audit, and the logic was changed so that only a successful result uses up a scan.
caseNumber: "001-A"
order: 1
draft: false
tags: [Mobile app, Subscription, ML]
meta:
  role: Product Designer
  timeline: ~2 months (May–June)
  team: Me (the only designer), 2 Flutter developers, a backend developer, QA, product manager, project manager
  platform: iOS, Android
deliverables: [Scan flow audit, Scan limit logic, Hypotheses backlog]
metrics: []
---

## The case

### New users kept arriving, but they didn't stay.

**Product:** ML-powered mineral identification app for iOS and Android, subscription model. It launched about 6 months before I joined. Analytics were being collected but hadn't yet been used for funnel or UX decisions.

**Business pain:** low retention and high churn after the trial, despite a steady flow of new users.

**Funnel at the time:** a 20-screen onboarding with an extended survey had raised trial conversion by 5 percentage points, but about 20% of users dropped off before finishing it.

## Evidence

### Users needed a certain number of free scans before starting a trial, and they barely had enough.

On one of our calls the PM pointed out that users convert to a trial much better once they've made a certain number of free scans. The free limit covered that number with almost no margin.

### Clue: failed scans still counted

During the scan flow audit I found that going back or hitting an identification error still used up a scan from the free limit.

So 1–2 scans lost to our errors were enough to keep the average user from reaching the number at which they usually start a trial.

## Solution

### A scan only counts when the user actually gets a result.

I brought this to the PM and the developers, and we changed the backend logic: a scan is deducted only after a successful result is shown.

The fix shipped on my last working day, so I don't have numbers on its effect. The reasoning behind it: every free scan lost to our errors pushed users further from the point where they usually start a trial.

## Hypotheses

### Case not closed: three hypotheses for the next iteration.

[TODO: you're reworking these — paste the new versions here]

**1. Lean onboarding.** If we trim the onboarding survey from 20 screens to 1–2 targeted questions about scan goals, then onboarding completion will rise, because we stop intimidating users with lengthy personal data collection. *Watch closely: impact on trial conversion.*

**2. Retention through ML precision.** If we shift focus from secondary features to core quality — real-time camera capture tips and backend filters for false identifications — then post-trial churn will decrease, because we address the user's main motivation for downloading the app.

**3. Visual trust across the funnel.** If we turn the funnel screens into a cohesive visual story with a clear emphasis on the mineral database and the trial value, then trial conversion will increase, because the product feels premium and trustworthy at every step.

## Verdict

### What this case taught me

[TODO: 2–3 lessons, one sentence each]

1. **Lesson one.**
2. **Lesson two.**
