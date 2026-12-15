import { resolveSupport } from './planner.js';
// The designer owns poses. Venue approvals cannot be granted by importing a file.
export const VERSION = 2;
export function migrateLayout(doc, modelRevision) {
  const version = doc.schema_version ?? 1;
  if (![1,VERSION].includes(version) || !Array.isArray(doc.items)) throw Error('Unsupported layout schema');
  if (doc.units && doc.units !== 'm') throw Error('Layout must be in metres');
  const ids = new Set();
  const items = doc.items.map((item,index) => {
    const id = item.id || item.name || item.sku+'_'+(index+1);
    if (!item.sku || !/^[\w-]+$/.test(item.sku) || typeof id !== 'string' || ids.has(id)) {
      throw Error('Missing SKU or duplicate object ID '+id);
    }
    ids.add(id);
    if (![item.x,item.z,item.y ?? 0,item.rot_deg ?? 0,item.height_offset_m ?? 0].every(Number.isFinite)
      || (item.scale != null && (!Array.isArray(item.scale) || item.scale.length!==3))
      || [...(item.scale || []),item.custom_w_m??1,item.custom_d_m??1,item.custom_h_m??1]
        .some(v=>!Number.isFinite(v) || v<=0)) throw Error('Invalid transform for '+id);
    return {...item,id};
  });
  const out = {...doc,id:doc.id || doc.layout || 'custom',items,units:'m',schema_version:VERSION,
    axes:'designer Y-up, rotation about Y in degrees', model_revision:modelRevision,
    approved:false, capacity_verified:false, verification:'Field Verification Required'};
  if (version===1) out.migrated_from=1;
  if (doc.model_revision && doc.model_revision!==modelRevision) out.source_model_revision=doc.model_revision;
  return out;
}

// Import only the embedded layout manifest. Never fetch URLs from an exchange file.
export async function readLayout(file) {
  if (/\.glb$/i.test(file.name)) {
    const data = await file.arrayBuffer();
    const view = new DataView(data);
    if (view.getUint32(0,true)!==0x46546c67 || view.getUint32(16,true)!==0x4e4f534a) throw Error('Invalid GLB');
    return JSON.parse(new TextDecoder().decode(new Uint8Array(data,20,view.getUint32(12,true)))).scenes[0].extras.lodgeLayout;
  }
  const json=JSON.parse(await file.text());
  return json.scenes?.[0]?.extras?.lodgeLayout || json;
}

// V1 treated zero and 165 mm as automatic floor heights. Preserve authored
// elevations in V2 and retain prior implied values in legacy_y_m on migration.
export function legacyY(item,version,surfaces) {
  if (item.z>13.5) return item.y ?? -4.3;
  if (item.y==null || ((version??1)===1 && [0,.165].includes(item.y))) {
    return resolveSupport(surfaces,item.x,item.z,item.y,item.id)?.y ?? item.y ?? 0;
  }
  return item.y;
}
