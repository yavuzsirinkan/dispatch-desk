# Dispatch Desk

A browser-based airline flight dispatch simulator and training academy, built around EASA rules and real-world data.

**Live site:** https://yavuzsirinkan.github.io/dispatch-desk/ (interface in Turkish)

> Educational project. Not for operational flight planning.

## What it does

- **Mission simulator:** an 11-step dispatch workflow for an A320neo:
  1. Mission briefing
  2. MEL review
  3. METAR/TAF interpretation against the ETA window
  4. NOTAM filtering
  5. Route and flight level
  6. Alternate selection against planning minima
  7. EASA fuel planning
  8. Weight and payload limits
  9. OFP release and captain review
  10. In-flight following with irregular operations (low visibility, medical diversion, cabin depressurisation)
  11. Debrief
- **Rule engine:** every check in the debrief is tied to its regulatory reference, for example CAT.OP.MPA.181/182, ORO.FTL.205 and SERA.5015.
- **Operational decisions:** ATFM slots (CTOT), crew flight duty period limits and fuel tankering economics.
- **Human factors layer:** missions can carry embedded cognitive traps, such as a habitual alternate, cost pressure, a planning-system error or a last-minute load change. The debrief classifies threats, errors and undesired states using the Threat and Error Management framework (ICAO Doc 9803, LOSA).
- **Live data:**
  - Real METAR/TAF from the NOAA Aviation Weather Center, through a Cloudflare Worker.
  - Missions generated from current real weather.
  - Airports, runways and navaids from OurAirports; coastlines and borders from Natural Earth, refreshed weekly by GitHub Actions.
- **Academy:** step-by-step lessons with diagrams, quizzes, spaced repetition and mock exams, plus a short series of sourced aviation-psychology articles.

## Architecture

No framework and no backend: the site is a single static HTML file.

| Path | Contents |
|---|---|
| `src/` | Modules (scenario generator, plan engine, rule engine, UI, academy, live data, human factors) and `shell.html` |
| `src/build.py` | Assembles the modules in a fixed order into `index.html` |
| `tests/` | Scenario validation (Node) and end-to-end mission runs (Playwright) |
| `scripts/build_navdata.py` | Builds `data/navdata.json` from public-domain sources |
| `worker/` | Cloudflare Worker that proxies METAR/TAF with CORS restricted to the site |

```bash
python3 src/build.py                   # build index.html
node tests/t.js                        # scenario generator checks
python3 tests/test4.py 8 run8          # full mission, seed 8 (needs Playwright + Chrome)
```

## Data sources

- Weather: NOAA Aviation Weather Center
- Airports, runways and navaids: OurAirports (public domain)
- Map lines: Natural Earth (public domain)

The airline, flight numbers and route waypoints in missions are fictional.

## Credits

Concept, operational content and direction: Yavuz Selim Şirinkan. Implemented with Claude (Anthropic) as an AI development partner.

---

**Türkçe:** Dispatch Desk, EASA kurallarına ve gerçek verilere dayanan, eğitim amaçlı bir uçuş harekât (dispeçer) simülatörü ve akademisidir. Gerçek uçuş planlaması için kullanılmaz. Geliştirme notları için `CLAUDE.md`, tasarım kararları için `docs/KARARLAR.md` dosyasına bakın.
