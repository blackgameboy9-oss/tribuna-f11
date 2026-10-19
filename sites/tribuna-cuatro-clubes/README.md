# Tribuna

Club dashboard for River Plate, FC Barcelona, Arsenal and Olimpo de Bahía Blanca.

## Data
- ESPN public site JSON endpoints for schedules (`fixture=true` for upcoming games), results, Spanish team news, and match summaries with confirmed rosters and key events.
- Solo Ascenso public Olimpo club page for Federal A fixtures, results and linked news. Scoped HTML parser fails closed if the page layout changes, with limited ESPN fallback clearly labeled.
- No API credentials, paid subscriptions, or app sign-in required by the implementation. Hosting audience follows Sites settings.
- Live scores: poll after 10 seconds while visible, refresh on tab/network return, no overlapping polls or browser/CDN API cache. Live ESPN payload cache: 5 seconds, concurrent upstream requests shared, 8-second timeout, stale fallback capped at two minutes and labeled. Historical schedules/news and Solo Ascenso retain longer caches; Federal A is not a guaranteed live feed. Updates depend on the provider and have no end-to-end latency guarantee.
- Cached upstream fallbacks are explicitly labeled stale. Missing times, lineups and source failures are displayed, never filled with fabricated data.
- Olimpo dates have no confirmed kickoff time. Internal noon date anchors are only used for sorting; UI suppresses time/countdown on these fixtures.
- News links point to the original articles. No article body is copied.

## Build
Use `node /root/.codex/plugins/cache/openai-curated-remote/sites/1.0.0/scripts/build-site.mjs` in the managed Sites checkout, or the generated package build scripts. Vinext/React with server route handlers on Cloudflare Workers. Preserve the Sites Vite integration.

## Validation
TypeScript noEmit and production build. Data adapters tested with actual source payloads for all four clubs, Olimpo dated fixture/news, confirmed 11-player rosters, validation, unrelated news filtering and caching. Browser visual QA was unavailable in the managed environment.

## Press and schedule update
- `/api/news`: Mundo Deportivo and AS for Barcelona; BBC Sport, The Guardian and Sky Sports for Arsenal; TyC Sports and La Nación for River; La Brújula 24 and Ascenso del Interior for Olimpo, alongside the existing ESPN/Solo Ascenso cards. Source feeds are fetched independently of scores, cached for five minutes, and dated entries older than 45 days are excluded.
- English headlines translated through the documented MyMemory API, using cache keys per title for seven days. Preserve the English headline, label automatic translation, and fall back explicitly to English on quota/network failures. Article links also offer Google Translate's Spanish reading view. No full article content is copied.
- Olimpo vs San Martín de Formosa away on 18 October 2026: user-supplied kickoff 15:30 Argentina, scoped to that fixture only.
- Club names and subtitles remain white when unselected.

## Standings and public chat
- `/api/standings`: ESPN full tables for River's zone, Premier League, LaLiga and Champions League; Solo Ascenso's Federal A tables and current Olimpo knockout phase from its latest sourced article. Refresh every 30 seconds while the standings tab is open; league-wide positions come from the source, with latency noted rather than claiming zero-delay Opta data.
- Olimpo's confirmed 18 October 2026, 15:30 Argentina kickoff is applied at both API and UI boundaries, with a bounded fallback fixture. A visible local countdown runs even if the source is missing or fails.
- D1 `DB` binding and immutable Drizzle migration add `chat_messages`. Public chat requires only a display name, stores messages server-side without expiry, polls for new messages and pages back through all older messages. SQL parameters, message/name bounds, same-origin POST check, request-id deduplication and a three-second client-id rate limit protect routine use. Display names are unverified; no account required.
- Validated with real table payloads, Federal A HTML and sourced semifinal article; Node SQLite executes the actual migration and API operations for persistence, paging, bounds, deduplication and rate limiting. No production chat test messages were posted.

## Match center and v5 visual update
- New `MatchCenter` displays starting lineups on a marked football pitch, formation and published positions, uniform colors and numbers, bench and substitution indicators. It is explicitly the initial XI, not an inferred live on-field roster. Missing formations use a labeled schematic fallback; no missing lineup is fabricated.
- `normalizeMatch` retains every available key event, clock, team, event type and actors; chronological timeline filters goals/cards/substitutions and supports reverse ordering. Refresh every 30 seconds with a 20-second upstream cache.
- River now explicitly separates Clausura and Apertura using ESPN's season-type metadata. Annual standings sum group-stage tables under AFA 2026 art. 24 and exclude playoffs. Statistical ties beyond points/GD/GF are marked unresolved for Fair Play; they are not silently broken by alphabetical order. Table cells keep their native table display, fixing column alignment.
- Spanish press feeds retain up to eight items per source with all topics, English feeds four each to bound translation work.
- Hero copy: Cuatro clubes. Tres amigos. Una pasión. The ball travels 13 px with a slow tilt; stars drift independently. Text has a narrow left-to-right sheen during the last part of each ten-second cycle. Reduced-motion preference disables those effects.
- Checked with actual match/tournament payloads, eleven-player placement, all significant events, annual calculations and tie handling; TypeScript and production build pass. Browser visual verification remains unavailable.

- Solo Ascenso match synthesis is now parsed for available Olimpo starting XIs, bench, goals, substitutions and cards. Unknown minutes and tactical schemes remain explicitly unavailable; broad position lines are displayed schematically, without inventing the exact formation. Coaches are excluded from the substitute player list.

## v6: ordering, shared pitch and hero
- Fixed the actual standings display defect: ESPN entries are not ordered by rank. Every normalized group now sorts by the supplied numeric position; if ranks are unavailable, points/GD/GF provide the fallback. Regression coverage reproduces both Argentine zones, monotonic ranks/points and Independiente above Estudiantes.
- Both starting XIs now share a single full-length pitch, with opposing directions and separate bench columns. Club kit patterns represent River's sash, Barça stripes, Arsenal sleeves, Olimpo stripes and other recognized identities. When a sourced alternate uniform differs from a recognized club palette, its reported colors are used. Unknown teams keep provider colors; goalkeeper colors are explicitly for contrast when no keeper kit is published. Generic jersey images from the source were visually checked and rejected because their colors did not match the provided match uniform metadata.
- Hero heading: Los equipos de los tres pibes. White text, purple traveling sheen/shadow, greater ball travel and 28 independently drifting stars spanning the entire hero. Header brand and arcade caption unchanged.
- Meaningful checks: both zones ordered 1–15 with descending points; fallback without ranks; kit identity and alternate-color logic; React static rendering confirms all 22 starters on one pitch, no team selector and unique SVG clipping IDs. TypeScript and production build passed; no browser visual QA is available.

## v7: page-wide stars, interaction motion and qualifications
- The 84-star layer is fixed behind the whole page, with independent transform-only drift. The ball stays in the hero. A pointer-transparent meteor crosses from outside the viewport to outside the opposite edge, beginning after 50 seconds and repeating on a 50-second CSS cycle. Reduced-motion preference hides it and stops decorative movement.
- Taps, selected clubs, tabs, fixture badges and opening panels have short transitions; no sounds or blocking overlays were added.
- River zone tables color the top eight octavos positions and distinguish the top four with home advantage. Annual tables show provisional three Libertadores/six Sudamericana positions, excluding the registered confirmed Apertura 2026 champion Belgrano (ESPN id 4; confirmed by AFA and the 24 May final). Cup winners/reordering/eligibility can alter the provisional spots; this limitation is shown in the UI. Unresolved statistical ties crossing a cup cutoff receive a disputed-place color. Rules: AFA 2026 arts. 14.2, 27 and 28.
- Standings qualification notes now translate the current provider English labels, including seeded/unseeded knockout-stage repechage, relegation and European competition qualification, into Spanish.
- Regression checks cover qualification cutoffs in both sorted zones, champion exclusion, disputed cutoff ties, and every English qualification label present in the current source payloads.

## v8: irregular sky and championship constellation
- Replaced correlated modular star coordinates with deterministic, independently generated x/y positions, removing the diagonal rows while keeping hydration stable.
- Three shooting stars cross the full viewport on the existing 50-second cycle, staggered at 50, 55 and 60 seconds after entry, then 100/105/110 and so on.
- Three large five-point gold stars form progressively from 210 individual dots in the central background, underneath the content. Each outline takes about five seconds; the completed trio stays softly visible. The hero ball is unchanged. Reduced-motion visitors see the completed constellation without animation.

## v9: constellation flash and selected-club pulse
- The three dotted background stars have one warm 2.6-second glow after the last dot finishes forming (16.2 seconds), returning to their original appearance. Reduced motion suppresses the flash.
- Added an accessible left-side “Actualidad del club” drawer above the existing chat trigger. It follows the selected club and summarizes available recent results (all competitions), last result, next/live match, each published league position and qualification note, Olimpo phase, and three latest available press headlines.
- This is a factual summary of existing API data, not invented editorial analysis. The drawer fetches standings only when open, polls every 30 seconds, cancels old club requests, labels partial/stale coverage, and links to existing full sections. Keyboard focus is trapped while open, Escape/outside click closes, and the trigger regains focus.

## v10: steady gold glow and conversational club summary
- Added the exact requested labels 1976 / 1986 / 2022 inside the three stars, appearing after each outline completes. These are user-requested decorative labels, not a claim that Argentina won in 1976. Completed stars brighten smoothly and retain their glow, with no flash-return cycle.
- Raised the club pulse trigger to 154px from the bottom (144px mobile), creating a clear gap above chat.
- Added a Spanish conversational reading of the last available result, recent trend and first relevant competition position. Commentary is deterministic from real scores and table rows; it dates the result explicitly, avoids claiming an old match happened today, avoids invented dressing-room/morale stories, and distinguishes the Olimpo knockout phase from group standings. Existing win/draw/loss indicators remain.

## v11: synchronized dates and knockout-aware Olimpo summary
- All three requested dates now begin appearing at the same 16.2-second instant as the completed-star glow. Raised the constellation opacity from .48/.50 to .76 and shifted to a richer warm gold, keeping the final glow steady.
- Olimpo's prose leads with the reported knockout phase and ascent objective; it no longer interprets the completed group table as an ongoing race. The historical group standings are labeled completed, with live leader-gap/qualification commentary suppressed. Recent result markers remain, but generic league-style trend judgments are omitted for Olimpo because isolated knockout results do not determine the outcome of the series.

## v12: Barça football news relevance
- Confirmed AS's club-tag feed includes unrelated football and basketball headlines, and ESPN's team-tag response contains broad competition stories tagged with many teams.
- Added one shared conservative relevance predicate before truncating press/ESPN news and at the combined UI boundary (also covering the pulse drawer). Non-football stories and Barcelona SC/Guayaquil stories are excluded; MD's specific FC Barcelona football section retains club opinion/player stories, while broad feeds require a direct Barça/club-person headline subject. Incidental mentions or a feed tag alone no longer suffice.
- Bumped the press feed cache namespace and rechecks cached rows. Some ambiguous Barça stories without a clear headline/section signal may be omitted in favor of relevance. The named club-person headline anchors are deliberately limited and may need maintenance when personnel changes.

## Netlify public address
Public alias: https://tribuna-lvd.netlify.app (Netlify project 38463d0a-9c21-49e5-a7cb-5c3379114b18). A forced 200 rewrite proxies all paths to the existing Sites publication, preserving the live server and D1 chat. This is a public address/front door, not a standalone backend migration. The chat origin guard accepts exactly this additional HTTPS origin and continues rejecting other origins. Original URL remains available for the installed Android app. Netlify package: /workspace/scratch/f1c852ebc32b/tribuna-netlify/tribuna-netlify.zip.

Games also use the existing public Netlify address: /trivia/, /ahorcado/, /la-fecha/. Specific prefix rewrites precede the main Tribuna wildcard. Reusable Netlify Drop configuration: deployment/netlify/. Primary Sites publications remain available as proxy origins.

## v52: complete agenda and quicker score reconciliation

- Removed the initial 16-match slice. All matches remain visible, ordered with live games first, followed clubs next and then nearby kickoffs/recent results. League/day/status filters remain available.
- League scoreboards supplement the selected club calendar. Duplicate upcoming calendar entries can no longer downgrade an in-progress/final event to scheduled. Detailed match summaries now refresh the score/state as well as the scorers, including VAR score reductions. Goal sounds and visible notifications share the short upstream cache.
- Agenda, club and match endpoints send no-store headers for the browser and CDN. Polling waits for each request before rescheduling, aborts on selection changes/unmount and refreshes when the tab/network resumes. ESPN remains the provider: this does not claim to fix delays within its own feed or replace it with Opta/API-Football.
- Checked with the real ESPN scoreboard for 18 October 2026: four LaLiga matches, including Real Madrid 4-1 Sevilla (401882839). Regression tests cover that event, 24 visible results, calendar downgrades, summary corrections, shared 5-second cache expiry, stale limits, partial responses and polling lifecycle. Browser visual QA unavailable in this environment.
- Run `node scripts/check-live-results.mjs`, `node scripts/check-home-render.mjs`, `node scripts/check-notifications.mjs`, `node scripts/check-match-sounds.mjs`, TypeScript and the Sites production build.

## v53: list/dialog score synchronization

- A fresh HTTP response may contain older match progress. Compare provider clocks and match phases before replacing scores, instead of trusting download time or always preferring the summary. A 64th-minute 2-0 cannot overwrite an 87th-minute 4-0. Equal/later-progress VAR score reductions remain allowed.
- The match API checks the league scoreboard using the provider's league slug and kickoff day. The page also shares accepted snapshots across agenda, club card and open dialog, so either surface can update the other. Different match/team IDs are rejected.
- Detailed data is preserved without inventing statistics or missing goals. When the scoreboard is ahead of the detailed response, the match center visibly labels the statistics/scorers/timeline as delayed and shows the detailed feed's last minute. The notice clears once a subsequent detailed response catches up.
- Added `node scripts/check-score-sync.mjs`: reproduces Monza-Cagliari 4-0 at 87 versus 2-0 at 64, verifies the real route, shared snapshot updates, rendered delayed-detail notice, final-state protection and legitimate VAR corrections. Existing live-results, home-render, notification and sound checks pass, plus TypeScript. Browser visual QA unavailable.
