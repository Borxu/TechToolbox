# TechToolbox

TechToolbox is an inventory app for the York University Department of Design's equipment cage, where students and professors borrow cameras, lighting, audio gear and other equipment.

This is a **proof of concept**, designed and built independently with **dummy data only**. It is not an official York University product. Department approval, York sign-in and real data would only follow if the department chose to adopt it.

## Why this project exists

The cage runs on a listing site, paper forms and email. Requests get missed, items get double-booked, and nobody can see at a glance what's available, who has it, or what condition it's in. This project replaces that process with one shared, up-to-date system: a digital transformation of a manual workflow.

It is also a case study in **designing and building with AI**. Every stage records what AI produced, what I decided, and where I changed or overruled it.

## Status

| Stage | Status |
| --- | --- |
| 1. Discovery | Done |
| 2. Definition (MVP scope) | Done |
| 3. Ideation (sitemap, user flows) | In progress |
| 4. Design (wireframes, look and feel) | Not started |
| 5. Prototype | Not started |
| 6. Testing | Not started |
| 7. Build | Not started |
| 8. Launch and reflect | Not started |

Version 1 covers the **student and professor** experience. The Cage Monitor and Admin experience comes later.

## What it will be

An installable **mobile web app**: it runs in any phone's browser and can be added to the home screen. Portfolio visitors will be able to try it with demo accounts ("Try as a student", "Try as a professor") without signing up.

## Planned releases

| Version | What it adds |
| --- | --- |
| v0.1 | Clickable wireframe prototype |
| v1.0 | First launch: the student and professor experience |
| v1.x | One "Could have" feature per release |
| v2.0 | The Cage Monitor and Admin experience |

See [CHANGELOG.md](CHANGELOG.md) for what each release contains.

## Repository structure

| Folder | What goes there |
| --- | --- |
| [`docs/`](docs/) | Process documentation: research, decisions and logs, exported from the project's Notion hub at each milestone |
| [`design/`](design/) | Design exports from Figma: sitemap, user flows, wireframes, and later the design system |
| [`app/`](app/) | The mobile web app's code, added at the build stage |

## How work gets into this repository

Nothing is committed straight to `main`. Each piece of work goes in through its own branch and pull request:

1. Create a branch named for the work, for example `design/sitemap` or `feat/booking-cart`.
2. Commit the changes to that branch.
3. Open a pull request into `main`, review it, then merge it.
4. Tag a release when a milestone is reached, for example `v0.1`.

Branch name prefixes:

| Prefix | Use |
| --- | --- |
| `setup/` | Repository setup and housekeeping |
| `docs/` | Process documentation |
| `design/` | Design exports |
| `feat/` | New app features |
| `fix/` | Bug fixes |

## Use of AI

This project is designed and built with AI tools, including Claude (research, documentation, sitemap and flow drafts), Claude Code (the build) and AI-based usability and accessibility testing. I set the direction, make every decision and review all output. AI persona testing is described as the best evidence available without access to real users, never as user testing.

No internal, confidential or personal York University data is used in this project or put into AI tools. Only publicly published York information and dummy data are used.
