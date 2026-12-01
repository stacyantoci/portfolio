---
title: Clearing a year of visual debt without losing what users recognised
summary: A year of urgent additions had cluttered the home screen. Instead of a radical redesign, I proposed putting the existing elements in order by fixing their hierarchy, contrast and spacing.
caseNumber: "001-C"
order: 3
draft: false
tags: [Mobile app, UI, Accessibility]
meta:
  role: Product Designer
  timeline: "[TODO: duration]"
  team: Me (the only designer), 2 developers, QA, product manager, project manager
  platform: iOS, Android
deliverables: [UX audit, UI redesign, Accessibility (WCAG 2.1)]
metrics:
  - value: "< 2:1"
    label: contrast of some text before the update
  - value: "AA"
    label: WCAG contrast across the screen after it
  - value: "AAA"
    label: contrast for body text
---

## The case

### Every new block was urgent, so every block shouted.

**Product:** ML-powered mineral identification app for iOS and Android, subscription model.

Over a year, new blocks kept being added to the home screen as business priorities shifted. Each new element was made as prominent as possible. The result was visual debt: broken hierarchy, cluttered screens and no room to breathe.

**Task:** update the home screen. The PM initially wanted a radical redesign of the hero section, which was crowded with competing elements.

## Evidence

### Many users simply couldn't read the screen.

User demographics showed a large share of older adults, and some of the text had a contrast below 2:1.

### Clue: the familiar layout was worth keeping

My UX audit showed that the problem wasn't the hero's structure but the noise inside it. Breaking a layout people already knew could confuse existing users, weaken brand recognition and potentially increase churn.

## Solution

### Keep the familiar shape, fix everything inside it.

**A compromise instead of a radical redesign.** I proposed to the PM that we keep the hero's core anatomy and familiar feel, and refine its grid and visual hierarchy instead.

**Visual clean-up.** I simplified the palette and removed extra gradients and background clutter left over from past iterations. Once the background was calm, the existing micro-animations finally became visible and drew attention to key elements.

**Focus on CTAs.** I rebalanced the hierarchy and made more space around the target actions.

**Accessibility.** I raised text and element contrast to WCAG AA (AAA for body text) and replaced heavy text blocks with short visual cards.

## Verdict

### Calmer for users, easier for the team.

- **For users:** less visual noise and readable text for an audience with many older adults.
- **For the team:** the cleaner layout made work easier for developers and QA. After the release, the developers started suggesting their own ideas for the screen, where before they had mostly just closed tickets.

We didn't measure the effect of this update separately.

[TODO: 2–3 lessons, one sentence each]
