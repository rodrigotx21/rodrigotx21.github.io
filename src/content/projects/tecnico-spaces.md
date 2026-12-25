---
title: Técnico Spaces
description: "Find any room at Técnico Lisboa, open it on the map and check its schedule. It installs on your phone like an app."
tech: [Vue, Python, Flask]
order: 4
pattern: 3
code: https://github.com/rodrigotx21/tecnico-spaces
# Uncomment once the API on your domain is back:
# live: https://tecnico-spaces.web.app
---

Técnico has a lot of rooms, and finding a particular one, or checking whether it is free, takes longer than it should. Técnico Spaces puts all of them behind one search box.

## What it does

- Searches every space by name or description, and forgives typos.
- Filters by type, from whole campuses down to single rooms.
- Shows a room's blueprint and its weekly schedule.
- Links to Google Maps for the spaces that have a location.
- Keeps the rooms you star at the top.

## How it works

The front end is a Vue app that installs as a progressive web app. It saves the list of spaces on your device, so it opens straight away and refreshes in the background. A small [Flask API](https://github.com/rodrigotx21/tecnico-spaces-backend) reads the data from Fénix, the university's own system.

The list is long, so the page only draws the cards that are on screen.

## Thanks

The idea came from Diogo Correia's [spaces.leic.pt](https://spaces.leic.pt).
