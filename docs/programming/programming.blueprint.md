# AIDDbook — Blueprint

> This blueprint tells what AIDDbook is made with, what each part does, and what nobody can break.

## Tech stack

| Layer | Technology | Reason |
|---|---|---|
| Site | Astro, run with Bun | It builds static pages, and GitHub Pages needs no server. |
| Commands | Bun | It installs dependencies, runs the scripts, and formats and checks the code. |
| Source | JavaScript, without `.ts` files | One language, with no type definitions. `bun lint` finds errors in the code. |

## Architecture

A static site shows the guides, and its previews read the examples. Scripts check and release it. See the [decisions](ADR.md).
See the [architecture](architecture.md).

## Requirements

The content must use the same names and paths, require no specific tool, and be easy to read.
See the [requirements](requirements.md).
