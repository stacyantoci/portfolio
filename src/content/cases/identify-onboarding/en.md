---
title: Fixing a leaky funnel by putting the core feature first
mark: "first"
summary: Low retention and high post-trial churn in an ML mineral identification app. I traced it to onboarding friction and a scan-limit bug that punished users for errors.
caseNumber: "001-A"
order: 1
draft: true
hidden: true
tags: [Mobile app, Subscription, ML]
meta:
  role: Product Designer
  timeline: "[TODO: duration]"
  team: "[TODO: team size / roles]"
  platform: iOS, Android
deliverables: [UX audit, Funnel analysis, Hypotheses backlog]
metrics:
  - value: "+5%"
    label: "trial conversion after the 20-screen onboarding survey [TODO: confirm]"
  - value: "~20%"
    label: drop-off during that onboarding
---

## Problem

### New users kept arriving, but they didn't stay.

**Product:** ML-powered mineral identification app for iOS and Android, subscription model. It launched ~6 months before I joined; analytics were being collected but never used for funnel optimisation or UX decisions.

**Business pain:** low retention and high churn after the trial, despite a steady influx of new traffic.

**Current state of the funnel:** a 20-screen onboarding with an extended survey had raised trial conversion by +5%, but about 20% of users dropped off before finishing it.

## Research

### Users came for one thing: an accurate identification.

User behaviour analysis showed that extra features created friction at the start, while people primarily expected high quality from the core feature set.

[TODO: what data you requested from analysts and what it showed — one or two concrete findings]

### Insight: the scan limit punished users for our errors

During the scan flow audit I found a critical flaw: going back or hitting an identification error still deducted from the user's free scan limit.

## Solution

### A scan only counts when the user actually gets a result.

I advocated with the PM and developers to change the backend logic: an attempt is deducted only after a successful result is shown.

This preserved early user trust and fixed a critical leak in the monetisation funnel.

[TODO: was it released? any signal after the fix — support tickets, reviews, conversion]

## Hypotheses

### What’s next: three hypotheses for the next iteration.

[TODO: you're reworking these — paste the new versions here]

**1. Lean onboarding.** If we trim the onboarding survey from 20 screens to 1–2 targeted questions about scan goals, then onboarding completion will rise, because we stop intimidating users with lengthy personal data collection. *Watch closely: impact on trial conversion.*

**2. Retention through ML precision.** If we shift focus from secondary features to core quality — real-time camera capture tips and backend filters for false identifications — then post-trial churn will decrease, because we address the user's main motivation for downloading the app.

**3. Visual trust across the funnel.** If we turn the funnel screens into a cohesive visual story with a clear emphasis on the mineral database and the trial value, then trial conversion will increase, because the product feels premium and trustworthy at every step.

## Result

### What this case taught me

[TODO: 2–3 lessons, one sentence each]

1. **Lesson one.**
2. **Lesson two.**
