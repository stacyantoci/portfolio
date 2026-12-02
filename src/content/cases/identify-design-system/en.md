---
title: A design system that roughly halved development time for a typical UI task
summary: The company wanted one multi-brand design system for every app. I proposed a standalone one based on Material 3, cleaned up production components together with the developers and moved routine screen work to Claude.
caseNumber: "001-B"
order: 2
draft: false
tags: [Design system, Mobile app, AI workflow]
meta:
  role: Product Designer
  timeline: ~2 months (May–June)
  team: Me (the only designer), 2 Flutter developers, a backend developer, QA, product manager, project manager
  platform: iOS, Android (Flutter)
deliverables: [Design system, Component audit, Tokens, Documentation, AI automation]
metrics:
  - value: "~2 → ~1"
    label: days of development for a typical UI task
---

## The case

### One design system for every product sounded efficient, until it started getting in the way.

**Product:** ML-powered mineral identification app for iOS and Android, subscription model.

The company tried to adopt a shared multi-brand design system across its whole app ecosystem. Each app had its own product strategy, so this caused conflicts in both Figma and the code.

## Evidence

### The production code had its own, unofficial design system.

Together with a Flutter developer I audited the atomic elements in production. We found redundant and duplicate modifications. For example, a custom button style used in only 5 places broke the system's consistency.

Styles were often overridden inline (`copyWith`) instead of using shared components.

[TODO: numbers from the audit, even approximate — how many duplicates / variants were found]

## Solution

### A mono-brand system, one source of truth, and AI on the routine work.

**Architecture.** I proposed a standalone mono-brand design system built on Material 3 guidelines and adapted to this product and its platforms, so we could pay down the accumulated design debt step by step.

**Code style.** Design and production had drifted apart in many places. The Flutter developer backed my initiative to bring them back in line: we agreed to drop inline overrides in favour of standard components, and the core elements moved onto shared templates.

**Graphic tokens.** I designed an extended colour palette and tokens for graphic elements, removing inconsistencies between screens.

**Documentation.** I wrote guidelines and specs for the most used UI elements (colours, typography, bottom sheets) and short cheat sheets for QA and developers, which made UI testing easier.

**AI in the workflow.** Using that documentation, I added Claude to the design workflow: it assembled screens and updated system bottom sheets according to the design system rules, which took routine work off my plate and sped up handoff.

## Verdict

### Less debt, smoother handoff, faster delivery.

- **Faster development:** a typical UI task took the developers about 1 day instead of 2. My design time stayed about the same: the gain came from design and code finally matching. Not every task depended on components, so it varied.
- **Cleaner code:** far fewer one-off styles and duplicate components in production and in Figma.
- **Smoother handoff:** fewer misunderstandings with developers and QA thanks to a single source of truth.

> "Stasia is a strong product designer with a systematic approach to work. She was responsible for the design of the mobile app and the growth of its design system, which we implemented together. Her mockups are always detailed and ready for implementation: states, edge cases and behaviour on different screens are all described. She knows how to balance UX quality, technical constraints and development deadlines."
>
> — **Stanislav**, Flutter Developer (LinkedIn recommendation, translated from Ukrainian)

[TODO: 2–3 lessons, one sentence each]
