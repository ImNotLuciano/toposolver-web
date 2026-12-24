# 🧭 TopoSolver

> *"The land is the only thing in the world worth working for, worth fighting for, worth dying for."* — Margaret Mitchell

> *"We shape our tools and thereafter our tools shape us."* — Marshall McLuhan

**TopoSolver** is a free web app that solves topography and surveying exercises automatically — and shows you *how*, step by step. 📐

🌐 **Try it live:** https://imnotluciano.github.io/toposolver-web/

## ✨ What it does

- 📸 **Reads exercises from photos** — snap a picture of your textbook or notebook (even split across pages, HEIC included) and AI extracts the data and the unknowns for you
- 🧮 **Solves any kind of problem** — triangles (Carnot, sine rule), polygons with any number of vertices, triangulations with angle tables and compensation, forward intersection, coordinate problems, geometric constructions
- 📝 **Step-by-step workings** — every phase explains *why* the calculation is possible, the base formula, the numeric substitution and the result, typeset GeoGebra-style with stacked fractions
- 🗺️ **Draws the figure** — Cartesian representation with sides, angles and measurements labelled on the drawing
- ✅ **Double-checks itself** — an AI verifier recalculates every resolution and automatically corrects it if something doesn't add up
- 🔢 **Check your own work** — enter your sides/surface and TopoSolver computes your error
- 📤 **Exports** — PNG (drawing + results table), DXF, and Excel with real formulas
- 🌍 **Trilingual** — Italian 🇮🇹, English 🇬🇧, Romanian 🇷🇴
- 🪟 **Liquid Glass UI** — iOS-style translucent panels, black & white, light/dark themes

## 🎯 Why it's useful

Surveying exercises are where small mistakes hide: a misread subscript, an uncompensated angle, a wrong vertex. TopoSolver never invents vertices or data — names and order always come from your exercise, angle sums are checked and compensated (e/3) before calculating, and insufficient data is reported instead of guessed. It's built for students working through books like *Misure, rilievo, progetto* who want to compare their notebook calculations against a clear, didactic solution.

> *"Measure twice, cut once."* — old surveyor's proverb 🪚

> *"God created the Earth, but the Dutch created the Netherlands"* — and surveyors measured both. 🇳🇱

## 🛠️ How it works

Pure HTML/CSS/JS in a single page, hosted free on GitHub Pages. Photo reading and verification run through Google Gemini via a Cloudflare Worker proxy, so no API key ever touches the browser.

---

Made with ❤️ and a lot of gon angles (200 gon = 180°, never forget). 🔺

## © License

Copyright © 2026 Luciano (ImNotLuciano). All rights reserved — see [LICENSE](LICENSE). Viewing and personal educational use of the live site are permitted; copying or republishing the code is not.
