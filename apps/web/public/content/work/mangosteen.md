---
title: Mangosteen
description: A minimal typing practice app with real-time feedback and live typing speed tracking
year: "2026"
updatedAt: "2026-12-17"
role: Full-Stack
stack: TypeScript, Effect, Effect UI, Tailwind CSS, Cloudflare Workers
repo: https://github.com/nawet-co/mangosteen
images:
  - /images/work/mangosteen/screenshot.png
---

## Overview

Mangosteen is a minimal typing practice app focused on a distraction-free experience. A centered practice sentence, immediate character feedback, and a live words-per-minute readout keep the attention on typing.

## Features

- **Real-time feedback** highlighting correct characters and underlining mistakes
- **Live typing speed** measured from the first character entered
- **Quick restart** to reset the exercise and return focus to typing
- **Cursor options** to switch between a line and a character-wide block
- **Shared design system** using Nawet's components and theme

## Architecture

The TypeScript monorepo separates the Effect UI frontend, API handlers, shared schemas, and design system into dedicated workspaces. Alchemy manages the Cloudflare deployment, while a pinned Nix development environment keeps local tooling consistent.
