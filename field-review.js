import { registration } from './registration.js';

const lift = registration.evidence.lift;
const pending = 'Field Verification Required';
export const routes = [
  ['pearl', 'Public arrival', 'Pearl pavement → signed entrance → vestibule → enclosed stair → F2 landing → hall jamb', 'Grade, tenant boundary, door swing, rail clearance and headroom'],
  ['switchback', 'South rooms', 'F2 core → west switchback → return landing → F3 upper rooms → Sky Lounge threshold', 'Both runs, turn, fixture pinch points and locks'],
  ['gallery', 'West gallery', 'F2 locker corridor → gallery stair → F3 landing → gallery threshold', 'Last rise, bypass, rail width and soffit'],
  ...['F2 locker corridor → hall', 'F3 bridge → gallery'].map((end, i) =>
    ['alley_' + (i+2), 'Alley service · F' + (i+2), 'Alley pavement → secured door → F1 lobby → cab ride → ' + end + ' threshold', 'Cab and door clearances, rated load and road case turn']),
].map(([id, name, path, measure]) => ({
  id, name, measure, available: false, status: pending,
  checkpoints: path.split(' → ').map(label => ({label, clear_m:null, record:null})),
}));
export const infrastructure = [
  ['power', 'Power circuits, outlets and cable paths'],
  ['data', 'Network, audio and stream patches'],
  ['rigging', 'Rigging attachments, fan clearance and loads'],
  ['projection', 'Throw, sightlines and blackout'],
  ['venue', 'Occupancy, access and emergency routes'],
].map(([id, label]) => ({id, label, approved:false, record:null, status:pending}));
const panel = document.getElementById('field-review');
if (panel) {
  const elevator = document.createElement('p');
  elevator.dataset.elevator = lift.source;
  elevator.style.cssText = 'margin:10px 0;font:13px/1.5 system-ui';
  elevator.textContent = 'Elevator · One car in one shaft · ' + lift.labels.join(' → ');
  panel.append(elevator);
  const review = document.createElement('details');
  review.style.cssText = 'margin:8px 0;padding:9px;border:1px solid #866332;border-radius:6px;background:#292117;color:#ffe4ad;font:12px/1.5 system-ui';
  review.innerHTML = `<summary style="cursor:pointer;font-weight:bold">${pending} · routes &amp; utilities</summary>
    <p>Provisional model · ${registration.model_revision}. F2 Grand Hall includes Fellowship banquet views. F3 includes the west gallery and southern rooms.</p>
    <p>12.60 m clear width and 9.15 m ceiling need laser ties. Check the hall tiers, stage returns, radiator, pendants and door swings. Rear-west EXIT is provisional. The lower west opening has no assigned destination.</p>
    <p>Enter on Pearl between the shops and take the center stair. The shops are outside the venue plan. The open gallery is a photo fit. Measure its rail, stair and sightlines before seating anyone.</p>
    <p data-circulation>${registration.evidence.switchback} Check the F2 landing door swing and passage to Billiards.</p>
    <p data-restrooms>Restrooms · Field Verification Required. The F2 pair and F3 area are reserved. Door locations, clearances, fixtures and interior layouts need an on-site check.</p>
    <p>Room boundaries, furnishings, upper links, exterior staging, signs and access are unverified. The roof monitor is opaque in this model. Confirm glazing, daylight and blackout on site.</p>
    ${routes.map(r => `<p data-route="${r.id}"><b>${r.name}</b><br>${r.checkpoints.map(c=>c.label).join(' → ')}<br>Check ${r.measure.toLowerCase()}.</p>`).join('')}
    <p>Each route requires a measured case and handler trial. No room booking or route clearance is implied.</p>
    ${infrastructure.map(s=>`<p data-service="${s.id}">${s.label}<br><b>${s.status}</b></p>`).join('')}
    <p>Patch points are planning references only. Obtain dated venue records for each night before use.</p>`;
  panel.append(review);
}
