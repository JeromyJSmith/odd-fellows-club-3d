# Odd Fellows Club (Boulder, CO) — 3D Event Designer, Venue Map & Billiards Lounge

Three static, subpath-safe spaces of the historic 1899 Odd Fellows Hall (IOOF Boulder Lodge #9, 1543 Pearl St, Boulder, CO 80302):

## Planning preview · lodge-20261215.4

The Grand Hall occupies F2 with a west F3 gallery. Laser measurements, route trials, rigging, circuits and dated venue clearance remain outstanding. The sample layouts are local planning examples. Import [evening](scenes/planning/evening.json) or [changeover](scenes/planning/changeover.json) using the designer. Previous layouts may show conflicts. See [export fingerprints](exports/export_report.json).

## Live Apps

- **Venue index:** **`https://jeromyjsmith.github.io/odd-fellows-club-3d/`** (`index.html`)
- **Velvet lodge walkthrough:** [velvet-lodge/](velvet-lodge/)
- **New look Ballroom (preview, Flutter):** [ballroom/](ballroom/)
- **Interactive Event Room Designer:** [designer.html](designer.html)
- **Georeferenced 1543 Pearl St 3D Map View (Exterior):** **`https://jeromyjsmith.github.io/odd-fellows-club-3d/map.html`**
- **2nd-Floor Billiards / Pool Lounge:** **`https://jeromyjsmith.github.io/odd-fellows-club-3d/billiards.html`**
- **IMAGINARIUM Multi-Style Showcase Hub:** **`https://jeromyjsmith.github.io/odd-fellows-club-3d/showcase/`**

## IMAGINARIUM Showcase (`showcase/`)

Seven [architectural studies](index.html#studies) and five other showcases of 1543 Pearl St. Use `flat-to-3d/?study=01` through `?study=07`, `ferrow/`, `aerix/`, `kelingking/` (continuous tau scroll descent), `veloce/` (dark luxury screening rooms), `lintel/` (clean-room 1:200 drafting desk rise). Shared engine: `showcase/shared/showcase_core.js`; vendored three/gsap/lenis under `showcase/vendor/`.

## Georeferenced 3D Map View (`map.html`)

MapLibre GL JS + OpenFreeMap Liberty 3D buildings of downtown Boulder with the Odd Fellows Hall georeferenced at `[-105.2750747, 40.0191658]` (OSM Way 242146685, street-grid tilt +13.4° CCW). Includes a **Peek Inside** mode (roof cutaway revealing the nested Main Lodge Hall shell) and camera presets. Exterior massing loads `./models/exterior/odd_fellows_exterior.glb`.

## 2nd-Floor Billiards / Pool Lounge (`billiards.html`)

Sculta-built billiards room (4510c9be photo reference · dimensions provisional): 15.10 x 7.20 x 3.55 m interior, 4 tripartite Pearl St windows (IOOF Rebekahs seal decal on #2 via `./textures/billiards_ioof_seal.png`), 3 covered 9-ft tables, 12 bowl pendants.

## Interactive Event Room Designer (`designer.html`)

Interactive Three.js WebGPU / WebGL2 event room and stage designer for the Main Lodge Hall.

## Features
- The designer opens with an empty hall. Open the [prop library](designer.html?camera=stage_diagonal&props=1) and drag a model into the room. Drag the gold edge to resize the sidebar. Double-click the edge to fit the collection.
- **Standard Gear (Locked Preview Dimensions):** PA stacks, monitors, FOH console, LED towers, floor uplights, drum kit, synth/guitar rig, tables, bar, lounge.
- **Resizable Experimental Rigs:** Big Stage Deck, Overhead Lighting Truss + LED Bars, Projection Screen with `W± / D± / H±` controls (`ft` & `m`) and quick stage size presets.
- Drag to move sideways and forward or back. Middle-drag or Shift-drag pans parallel to the screen. Right-drag looks around. Option/Alt-drag orbits. The wheel travels along the view.
- Click a prop to select it. Double-click a prop to move it or a surface to fly there. Use R to rotate the selected prop and Q/E to descend or ascend.
- [One elevator](designer.html?camera=lift_landing) serves ground, middle and top. For load-in, check the road case against clear dimensions and rated load.
- [Pearl landing](designer.html?camera=pearl_landing) and [west switchback](designer.html?camera=west_switchback) follow the marked views. Door swing, widths and the kitchen-side passage are provisional.
- Check placement conflicts in the designer. Export JSON to keep your changes. All capacities require dated venue approval.
