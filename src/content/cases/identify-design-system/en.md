---
title: A design system that let developers build faster than I could design
mark: "faster"
summary: Instead of forcing a shared multi-brand system, I built a standalone Material 3–based design system with engineering, cleaned up production components and plugged AI into the workflow.
caseNumber: "001-B"
order: 2
draft: true
hidden: true
tags: [Design system, Mobile app, AI workflow]
meta:
  role: Product Designer
  timeline: "[TODO: duration]"
  team: "[TODO: e.g. me + Flutter engineer + QA]"
  platform: iOS, Android (Flutter)
deliverables: [Design system, Component audit, Tokens, Documentation, AI automation]
metrics: []
---

## Problem

### One design system for every product sounded efficient — until it didn't.

**Product:** ML-powered mineral identification app for iOS and Android, subscription model.

The company tried to adopt a shared multi-brand design system across its whole app ecosystem. Because each app had a different product strategy, this created potential conflicts in both Figma and the codebase.

## Research

### The production code had its own, unofficial design system.

Together with a Flutter engineer I audited the atomic elements in production. We found redundant and duplicate modifications — for example, a custom button style used in only 5 places that broke system consistency.

Styles were often overridden inline (`copyWith`) instead of using shared components.

[TODO: numbers from the audit, even approximate — how many duplicates / variants were found]

## Solution

### A mono-brand system, one source of truth, and AI doing the repetitive part.

**Architecture.** I advocated for a standalone mono-brand design system built on Material 3 guidelines and tailored to this product's needs and platforms, systematically reducing the accumulated design debt.

**Code style.** I persuaded engineering to move away from isolated inline overrides in favour of clean, standardised components. After we aligned, the developer migrated core elements to single-source templates.

**Graphic tokens.** I designed an expanded colour palette and tokens for graphic elements, removing inconsistencies between pages.

**Documentation.** I wrote guidelines and specs for the most used UI elements (colours, typography, bottom sheets) and short cheat sheets for QA and developers, which made UI testing easier.

**AI in the workflow.** Based on that documentation I integrated Claude into the design workflow to speed up screen assembly and update system bottom sheets according to the design system rules — removing repetitive work and accelerating handoff.

## Result

### Less debt, smoother handoff, faster delivery.

- **Reduced UI debt:** no more fragmented tokens and components in Figma or in production.
- **Transparent handoff:** fewer misunderstandings with dev and QA thanks to a single source of truth.
- **Faster scaling:** new patterns could be rolled out quickly without losing consistency.

> "Stasia is a strong product designer with a systematic approach to work. She was responsible for the design of the mobile app and the growth of its design system, which we implemented together. Her mockups are always detailed and ready for implementation: states, edge cases and behaviour on different screens are all described. She knows how to balance UX quality, technical constraints and development deadlines."
>
> — **Stanislav**, Flutter Developer (LinkedIn recommendation, translated from Ukrainian)

[TODO: 2–3 lessons, one sentence each]
