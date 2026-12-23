---
title: "How to get trial start to 10%: research, a hypothesis and a paywall for an AI calorie tracker"
mark: "to 10%"
summary: While researching calorie trackers, I realised what puts me off them the most, and wanted to make my own version, one that is easy to recognise among hundreds of others.
caseNumber: "002"
order: 4
draft: true
tags: [Case study, B2C, Branding, UI]
meta:
  role: Solo Product Designer
  timeline: "Case study, November 2026"
  tools: Figma, Sensor Tower, AppMagic, Claude, Mobbin
deliverables: [Research, Defining metrics, Forming hypotheses, Branding, UI]
metrics: []
---

## About the project

That’s how the Lagom concept came about: a B2C app where the focus shifts from numbers and charts to balance and taking care of your health, because the plate fills up during the day and shows where your eating habits could be better.

Of course, I didn’t skip monetization: after a thorough look at the market, I designed the paywall to convert at least 10% of users into trial start.

## Problem

> People want to manage their weight without straining, but trackers make them study the interface and count every calorie, turning food into numbers, norms, debts and anxiety. And they all look the same.

## Concept

### A recipe for a cosy calorie tracker

My answer to a faceless market was a plate. Empty in the morning, it fills up during the day, and you can always see how balanced your food is. Calories don’t go anywhere, of course, as in any tracker, but you also see where the imbalance hides and what to adjust, and the hints are written in the app’s tone of voice.

Getting to know the niche, I looked through several competitors. Some are memorable for a mascot, some have an interesting onboarding, but the home screen is very standard in almost all of them. Unless you remember the palette, you’d hardly guess which app you’re in.

That’s why I wrapped Lagom in a personal diary styled as grandma’s recipe book. And the main idea of the app is “just the right amount” (from Swedish).

<p class="todo-shot">Visual: brand formula, colours and watercolour</p>

<p class="todo-shot">Visual: brand formula, texture, typeface and buttons</p>

## Research

### Branding is done, now about money

The product is new, so I designed the paywall from scratch. In AppMagic I quickly went through about 20 trackers by revenue and downloads, narrowed them down to 12, and picked the 5 most interesting ones. My benchmark was a revenue-to-downloads ratio of $2.5 per download and higher.

Separately, I defined the North Star: for an AI calorie tracker it’s a fully logged day, because that’s what a person comes to the app for, and I kept this in mind while building the paywall.

I downloaded the top 5 apps and went from install to the home screen in each, looking at onboarding screens and paywalls as parts of the monetization funnel. That’s how I broke the competitors’ techniques into pieces and kept only those that nudge a person to pay and fit my tone of voice.

<p class="todo-shot">Visual: prioritization table</p>

## Priorities

### Take, test, postpone

I sorted the top 5’s techniques by two questions: is it typical for the niche, and does it fit my product right now? What is typical and fits, I take. What is untypical but interesting, I turn into hypotheses and test step by step. The rest goes to the backlog, to come back to when the time is right.

<p class="todo-shot">Visual: 2×2 matrix</p>

- **Typical + fits → take:** a soft paywall after onboarding, “save your plan” sign-up, a yearly plan with a trial, Last chance (adapted to grandma’s voice: a treat from grandma)
- **Untypical + fits → test (hypothesis):** working with a person’s doubts
- **Typical + doesn’t fit → postpone:** social proof (made-up reviews hurt trust), a scrolling paywall
- **Untypical + doesn’t fit →** empty

## First version

### The first ~~pancake~~ paywall is always lumpy

At first I tried to fit everything on one screen, but the meanings fell apart: 3+ messages on a screen send mixed signals and lead to cognitive overload and losing the user. So I moved to a long scrolling paywall, because the analysis showed it’s a typical pattern for the niche. But from my previous experience I know that most users don’t think of scrolling. That’s how I arrived at the main hypothesis.

<p class="todo-shot">Visual: competitors’ approaches, a long scrolling paywall and plans placed before the timeline</p>

## Hypothesis

### Step by step to payment

> If the paywall after onboarding is split into a sequence of screens, trial start will be at least 10%, because each screen removes one doubt: about value, terms or price — and the next screen appears only when the previous one hasn’t worked.

Metric: the main metric is trial start, the share of those who saw the paywall and started a free trial. The 10% goal is based on my previous experience in products. It has not been tested on a real audience.

<p class="todo-shot">Visual: 4 paywall screens</p>

1. Why do I need this?
2. What happens after I tap?
3. Am I overpaying?
4. What if I close it?

In a live product, once the baseline was set, I would continue experimenting with paywalls and work on the onboarding as a whole for a stronger result.

## Takeaways

### How my approach to metrics and hypotheses changed

Before the course I gathered knowledge about metrics and hypotheses bit by bit, out of my own interest. While working on Lagom I got the foundation and understood where each metric comes from and where to apply it.

What changed in my work:

- North Star was the hardest, but it’s where it clicked how everything is connected: the action we consider the product’s main value shapes both activation and what we offer a person on the paywall.
- I used to pick a behavioural metric everywhere; now I distinguish three levels: target, behavioural and counter-metric.
- I narrow a metric down to a specific action, not to “more people”.
- I used to be afraid of writing percentages, so “will grow” stayed too vague. Numbers out of thin air scared me, but it got easier once I understood what growth against a baseline means.
