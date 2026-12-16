# Grand Hall scenarios

Select an event in the top bar or the Layouts drawer. Use `designer.html?scenario=live-concert` on Pages or `/scenes/viewer/?scenario=live-concert` locally. Without a scenario, the original empty-shell tour opens. The architectural clean preset jumps to the hall and restores the ceremony group.

## Compose and render

From the workspace root, choose a new ID. The composer refuses existing names. Use one creation command per ID.

```sh
uv run python scripts/compose_scenario.py --new winter-dinner --from-template gala-banquet
uv run python scripts/compose_scenario.py --new afterparty --spec research/afterparty.json
uv run python scripts/compose_scenario.py --validate-all
node scripts/render_scenario.mjs --scenario winter-dinner
```

Run `--from-template gala-banquet` alone to print editable JSON. Use `--spec PATH` alone for validation of a complete manifest. Each event has one JSON file and a matching index entry. Reload the viewer after registration. For live iterations, call `await window.__VIEWER_SCENARIO__.apply(spec)` with the JSON object or a registered ID. The API also provides `list()`, `getActive()`, `clear()` and `update(seconds)`. The viewer drives animation.

- Use the four manifests as examples. Coordinates are designer metres with Y up. Every item needs a catalog SKU, X and Z. Omit Y for automatic support or enter the exact floor, dais, gallery or deck elevation. Rotation is in degrees around Y. Custom stage width spans local Z and depth spans local X. Use a scalar or XYZ array for scale.
- Set `hide_stage_ceremonial` to remove the five chairs and lectern while retaining the stage curtain. Seated guests face local +X. Their pivots belong 0.725 m from a round table center on one of eight 45-degree axes, facing inward. Their hips sit 0.195 m behind the pivot.
- Lighting moods 0 through 3 select daylight, warm pendants, club and rear projection. Projection themes include celestial_aurora, kinetic_concert, gala_gold_filigree, architectural_grid and custom_banner. Palettes use #RRGGBB strings. Use the five surface names in immersive-projection-show.json.
- Item and role counts describe placed objects. A crowd cluster represents four people. G5 checks modeled clearances only. These previews do not establish venue, capacity or rigging approval.

The renderer uses Chrome and Playwright on 8742. The strict room gate uses 8743. Set PLAYWRIGHT_PATH to an existing Playwright module when needed. First renders go to research/qa_reports/scenarios/ID/ and later runs use timestamped subdirectories. Read summary.json beside each contact sheet.

### Theatrical karaoke

Open `designer.html?scenario=theatrical-karaoke-party` for the 10:30 PM show. Append `&phase=early_doors&capture=cam_foh_wide` for the 8 PM soundcheck view. Select a lens to preview its framing. Moving or turning leaves the preview and restores the rig. No video is recorded.

Use `window.__VIEWER_SCENARIO__` methods `setPhase(id)`, `getPhase()`, `listCameras()`, `viewCamera(id)` and `getCapture()`. Keep each capture item's ID paired with its bookmark when repositioning equipment. Measure the optical center above the local deck using catalog lens_y. Set pos and tgt in world metres and fov in degrees. Visitor presets retain their separate 1.524 m eye height.

Run `uv run python scripts/compose_scenario.py --validate-all` then `node scripts/render_scenario.mjs --scenario theatrical-karaoke-party` to compare visitor views, lenses and both phases.

### Quick Arrange

Open **Arrange** with / or Cmd/Ctrl+K. Type an event, press Enter and refine it with another sentence. Use Esc to see the entire room. **Undo** steps back through prompts. **Share** copies a URL containing the prompts, so keep private details out of shared descriptions.

1. Try `Theatrical karaoke with live band, 4 cameras, peak 11pm, marquee "BOULDER KARAOKE"`.
2. Try `Candlelit banquet with 6 round tables, warm 8pm lighting, bar and toast podium` for a fresh plan.
3. Follow up with `clear tables for bigger dance floor`, `double the crowd and add 4 capture cameras` and `switch to 11pm peak night marquee "AFTER PARTY"`.

The local parser recognizes event types, counts, lighting, quoted titles and exact catalog IDs. It uses fixed venue anchors and searches open space for additional objects. The four lens types are master wide, reverse, roving and balcony. Requested counts are limited by available space. Solve time excludes fetching models and drawing the scene. G5 checks modeled door clearances only. Verify actual circulation and capacity with the venue.

The CLI runs the same solver. Use fresh output paths for every version.

```sh
uv run python scripts/compose_scenario.py --arrange 'Improv circle with 3 cameras' --out research/improv-v1.json
uv run python scripts/compose_scenario.py --previous research/improv-v1.json --arrange 'add 4 cocktail tables' --out research/improv-v2.json
```

Add `--register --new friday-improv` to publish a named preset in the local scenario index. Rebuild Pages to distribute it. Run `node scripts/test_arranger.mjs` for catalog and clearance tests and `node scripts/verify_arranger.mjs` for WebGPU screenshots and browser checks.
