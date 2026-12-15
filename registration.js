import { registration } from './mounts.js';
export { registration };
export const { pos: SHELL_POS, rotY: SHELL_ROT_Y } = registration.models.shell;
const [east, floor, south] = SHELL_POS;
export const UNIFIED_INVERSE = { pos: [-south, -floor, east], rotY: -SHELL_ROT_Y };
export const buildingToDesigner = (x, y, z) => [z - south, y - floor, east - x];

export function identify(root, url) {
  const key = Object.keys(registration.models).find(k => url.endsWith(registration.models[k].glb));
  if (!key) return;
  root.userData.component = key;
  root.userData.model_revision = registration.model_revision;
  root.traverse(node => {
    if (!node.name) return;
    node.userData.stableId = key + '/' + node.name;
    const elevator = node.name.startsWith('tower_elev_');
    node.userData.evidenceTier = elevator ? registration.evidence.lift.source : 'provisional';
    if (elevator) node.userData.dimensionTier = 'model';
    if (node.name === 'door_casing_west_unassigned') node.userData.destination = 'unassigned';
    if (!node.isMesh) return;
    let layer = 'architecture';
    if (/^(fixture_|pendant_|lamp_|balc_lamp_)/.test(node.name)) layer = 'fixedFixtures';
    if (/chair|cushion|sofa|table|ottoman|stool|piano|bench|pew|settee/.test(node.name) ||
        /^(stage_ceremonial|perimeter_seating)$/.test(node.parent?.name)) layer = 'looseFurniture';
    if (['storefront_fascia','blade_sign_panel'].includes(node.name)) layer = 'proposedEventSignage';
    node.userData.layer = layer;
  });
  if (key !== 'shell') return;
  for (const [stableId, xyz] of Object.entries(registration.patchAnchors)) {
    const name = stableId.split('/')[1];
    const anchor = root.getObjectByName(name) || new root.constructor();
    anchor.name = name;
    anchor.position.fromArray(xyz);
    Object.assign(anchor.userData, { stableId, layer: 'productionAnchors', provisional: true, approved: false });
    if (!anchor.parent) root.add(anchor);
  }
}
