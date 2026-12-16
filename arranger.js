// Shared by the static viewer and Node. A new event replaces the previous
// design. Modifiers update a copy of the intent, never the placed meshes.
import {pack} from './packing.js';

const modes = [
  ['empty', /\b(?:empty|clear (?:the )?(?:grand )?(?:hall|room)|reset|architectural clean)\b/, 'Empty hall', 0],
  ['karaoke', /\bkaraoke\b/, 'Theatrical karaoke', 28],
  ['round', /\b(?:improv|comedy|in the round|circle stage|center stage)\b/, 'In the round', 26],
  ['banquet', /\b(?:gala|banquet|dinner|reception dinner)\b/, 'Banquet dinner', 32],
  ['panel', /\bpanel\b/, 'Panel discussion', 18],
  ['keynote', /\b(?:keynote|presentation|lecture|conference|podium talk)\b/, 'Keynote', 20],
  ['cocktail', /\b(?:cocktail (?:mixer|party|hour|reception)|mixer|reception)\b/, 'Cocktail mixer', 20],
  ['dj', /\b(?:dj|dance party|disco|nightclub|rave|club party)\b/, 'Dance party', 32],
  ['concert', /\b(?:concert|live music|live band)\b/, 'Live concert', 34],
];
const lenses=['wide','reverse','roving','balcony'];
const quantities=[
  ['rounds','(?:round|banquet|dining)(?: dinner)? tables?',4],
  ['highboys','cocktail tables?|high ?boys?|standing tables?',4],
  ['bars','(?:drinks? )?bars?|drink stations?',1],
  ['lounges','(?:vip )?lounges?(?: pods?)?',1],
  ['rect6','(?:6 ?(?:ft|foot)|six foot)(?: rectangular| buffet| communal)? tables?',1],
  ['rect8','(?:(?:8 ?(?:ft|foot) )?(?:rectangular|communal|buffet)|8 ?(?:ft|foot)) tables?|buffets?',1],
];
const words=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'];
const bound=(n,max=100)=>Math.max(0,Math.min(max,n));
function initial(mode,title,crowd){
  const band=['karaoke','concert'].includes(mode);
  return {mode,title,crowd,balcony:0,rounds:mode==='banquet'?4:0,highboys:mode==='cocktail'?5:0,
    bars:0,lounges:0,rect8:0,rect6:0,cameras:[],extras:{},podium:['panel','keynote'].includes(mode),
    band,foh:band||mode==='dj',marquee:'',theme:'',late:false,
    phase:['empty','keynote','panel'].includes(mode)?'daylight':['banquet','cocktail'].includes(mode)?'early_doors':'peak_party'};
}
export function parsePrompt(prompt,prevState){
  if(typeof prompt!=='string'||!prompt.trim()) throw Error('Describe the event or change you want.');
  if(prompt.length>2000) throw Error('Keep each request under 2,000 characters.');
  let banner;
  const requested=[];
  const text=prompt.replace(/["“]([^"”]+)["”]|(?:^|\s)['‘]([^'’]+)['’]/gu,(_,a,b)=>{
    banner=(a??b).trim().slice(0,100);return ' ';
  }).toLowerCase().replace(/\b(?:(\d+) )?([a-z][a-z0-9]*(?:_[a-z0-9]+)+)\b/g,(_,n,sku)=>{
    requested.push([sku,Number(n??1)]);return ' ';
  }).replace(/-/g,' ').replace(/\s+/g,' ').trim()
    .replace(/\b(?:zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\b/g,w=>words.indexOf(w));
  const delta=/^(?:\+|add\b|remove\b|more\b|no\b|without\b|clear tables|double\b)/.test(text);
  const kind=modes.find(([,re])=>re.test(text));
  const reset=kind&&(!delta||kind[0]==='empty'||!prevState);
  const [mode,,title,crowd]=kind??['custom',null,'Grand Hall',0];
  const s=reset||!prevState?initial(mode,title,crowd):structuredClone(prevState);
  if(reset&&mode==='empty')return s;
  const add=/^(?:\+|add\b)|\badd\b/.test(text);
  const clearTables=/\b(?:remove|clear|no|without) (?:all |the )?tables?\b/.test(text);
  if(clearTables)s.rounds=s.highboys=s.rect6=s.rect8=0;
  for(const [key,pattern,fallback] of quantities){
    const m=text.match(new RegExp('\\b(?:(no|without|remove|clear|add) )?(?:(\\d+|a|an) )?(?:'+pattern+')\\b'));
    if(!m)continue;
    const n=m[2]?(/^a/.test(m[2])?1:Number(m[2])):add?1:fallback;
    const removing=m[1]&&m[1]!=='add';
    s[key]=bound(removing?(m[2]?s[key]-n:0):(add&&!reset?s[key]:0)+n,20);
    if(key==='rounds'&&(reset||!prevState)&&s.mode==='banquet')s.crowd=s.rounds*8;
  }
  for(const [key,re] of [['podium','(?:toast )?podium|lectern'],['foh','foh|front of house|sound desk|mixing board'],['band','(?:live )?band']]){
    const m=text.match(new RegExp('\\b(?:(no|without|remove) )?(?:'+re+')\\b'));
    if(m)s[key]=!m[1];
  }
  if(/\b(packed|dense|full house)\b/.test(text))s.crowd=58;
  if(/\bmedium\b/.test(text))s.crowd=24;
  if(/\bsparse\b/.test(text))s.crowd=8;
  if(/double (?:the )?(?:audience|crowd|guests)/.test(text))s.crowd=2*(s.crowd||8);
  if(/more (?:people|crowd|dancers|guests)/.test(text))s.crowd+=Math.max(8,Math.ceil(s.crowd*.4));
  const number=text.replace(/\d+ (?:guests|people|viewers) (?:on|in) (?:the )?balcony/g,'').replace(/\d+ (?:balcony|gallery) (?:guests|people|onlookers)/g,'').match(/\b(\d+) (?:seated |standing |dancing )?(?:people|guests?|dancers?|attendees|crowd|audience)\b|crowd of (\d+)/);
  if(number)s.crowd=(add&&!reset?s.crowd:0)+Number(number[1]??number[2]);
  else if(!s.crowd&&/\b(crowd|dancers|audience|guests)\b/.test(text))s.crowd=20;
  s.crowd=bound(s.crowd,160);
  const balcony=text.match(/(?:(\d+) )?(?:balcony|gallery) (?:guests|people|onlookers|crowd|viewers)|(?:(\d+) )?(?:guests|people|viewers) (?:on|in) (?:the )?balcony/);
  if(balcony)s.balcony=bound(Number(balcony[1]??balcony[2]??6),10);
  if(/(?:no|remove|clear|without) (?:the )?(?:crowd|people|guests|audience|dancers)/.test(text))s.crowd=s.balcony=0;
  if(/(?:no|clear|remove) balcony (?:crowd|guests)/.test(text))s.balcony=0;

  const named=[['balcony',/balcony cam/],['roving',/gimbal|roving cam/],['reverse',/reaction cam|reverse cam/],['wide',/wide cam|master cam|foh cam|tripod/]]
    .filter(([,re])=>re.test(text)).map(([k])=>k);
  const cams=text.match(/\b(?:(\d+) )?(?:capture )?cam(?:era)?s?\b/);
  if(named.length)s.cameras=/\b(?:no|remove|without)\b/.test(text)?s.cameras.filter(k=>!named.includes(k)):[...new Set([...(add?s.cameras:[]),...named])];
  else if(cams){
    const n=bound(Number(cams[1]??(/\ba (?:capture )?cam/.test(text)?1:4)),4);
    const kept=add?s.cameras:[];
    s.cameras=[...new Set([...kept,...lenses])].slice(0,kept.length+n);
  }
  if(/(?:no|remove|clear|without) (?:all )?(?:capture )?cam/.test(text))s.cameras=[];

  if(/warm|candle|early doors|\b8(?::00)?\s*p\.?m/.test(text))s.phase='early_doors';
  if(/peak|late night|nightclub|\bclub\b|\b(?:10(?::30)?|11(?::00)?)\s*p\.?m/.test(text)){
    s.phase='peak_party';s.late=/\b11/.test(text);
  }
  if(/\bparty\b/.test(text)&&!kind&&!banner&&!/warm|candle|early|8 ?pm/.test(text))s.phase='peak_party';
  if(/daylight|daytime|morning/.test(text))s.phase='daylight';
  if(/aurora/.test(text))s.theme='celestial_aurora';
  if(/neon/.test(text))s.theme='kinetic_concert';
  if(banner!==undefined)s.marquee=banner;
  if(/(?:clear|remove|no) (?:marquee|banner)/.test(text))s.marquee='';
  // Exact catalog identifiers also work as requests for specialist equipment.
  for(const [sku,n] of requested){
    s.extras[sku]=bound((add?s.extras[sku]||0:0)+n,12);
  }
  return s;
}

function lighting(s){
  const night=s.phase!=='daylight',warm=['banquet','cocktail'].includes(s.mode)&&!s.late;
  const palette=s.theme==='celestial_aurora'?['#13cec6','#948bff','#2e61ee']:
    warm&&!s.theme?['#ffc565','#ffdca2','#da6942']:['#ff388f','#ffc352','#38eafa'];
  const theme=s.theme||(warm?'gala_gold_filigree':['karaoke','round'].includes(s.mode)?'karaoke_theatrical':'kinetic_concert');
  const time_phases={
    early_doors:{label:'8:00 PM · Doors',lighting_mood:1,ambient_override:.67,night_windows:true,beam_opacity:.075,spot_intensity:22},
    peak_party:{label:(s.late?'11:00':'10:30')+' PM · Peak',lighting_mood:2,ambient_override:.45,night_windows:true,beam_opacity:.21,spot_intensity:68}
  };
  const phase=time_phases[s.phase];
  const surfaces=['stage_backdrop','rear_wall','balcony_fascia','east_arches','cove_ceiling'];
  const projection_mapping=night||s.marquee||s.theme?surfaces.map((surface,j)=>({
    surface,theme,palette,opacity:j===4?.32:.94,speed:warm?.35:.84,
    title:j<3?s.marquee||s.title.toUpperCase():'',
    subtitle:j===0&&s.mode==='karaoke'?'Open mic • Live band':''
  })):[];
  const beams=night?[-1,1,-1,1,-1,1].map((side,j)=>({
    origin:[s.mode==='round'?side*2.7:-4.45,6.62,side*(1+j*.36)],
    target:s.mode==='round'?[side*(j%3)*.43,.32,side*.56]:j<2?[-5.88,.457,side*.72]:[j-3,0,side*1.55],
    color:j<2?'#ffe2ac':palette[j%3],radiusTop:.05,radiusBottom:j<2?.86:1.3,
    opacity:phase.beam_opacity,spotIntensity:j<4?phase.spot_intensity:0,sway:warm?.03:.23
  })):[];
  const uplights=night?[-1,1].flatMap(side=>[-4,-1.6,1.6,4].map((x,j)=>({
    pos:[x,.28,side*5.94],wallNormal:[0,0,-side],color:palette[j%3],width:2,height:6.1,opacity:.57
  }))):[];
  return {lighting_mood:phase?.lighting_mood??0,ambient_override:phase?.ambient_override??.9,night_windows:night,
    ...(night?{time_phases,default_phase:s.phase}:{}),projection_mapping,beams,uplights};
}

export function solveArrangement(intent,catalogMeta){
  const start=performance.now();
  const state=structuredClone(intent);
  for(const sku of Object.keys(state.extras)){
    const known=Array.isArray(catalogMeta)?catalogMeta.some(m=>m.sku===sku):
      catalogMeta instanceof Map?catalogMeta.has(sku):Object.hasOwn(catalogMeta,sku);
    if(!known)throw Error('Unknown catalog item: '+sku);
  }
  const {items,capture_cameras}=pack(state,catalogMeta);
  const spec={id:'quick-arrange',schema_version:2,title:state.title,badge:'Quick Arrange',
    tagline:state.marquee||state.title,recommended_camera:'stage_diagonal',
    hide_stage_ceremonial:state.mode!=='empty'||items.length>0,items,capture_cameras,...lighting(state),arrangement:state};
  const elapsed_ms=Math.ceil((performance.now()-start)*100)/100;
  const guests=items.reduce((n,t)=>n+(t.role!=='guest'?0:t.sku==='guest_group_3'?3:t.sku==='guest_crowd_cluster'?4:1),0);
  const capacity=guests<state.crowd+state.balcony?' · '+guests+' guests fit':'';
  const summary=items.length+' items · '+capture_cameras.length+' cams · '+(spec.time_phases?.[state.phase].label??'Daylight')+capacity+' · '+Math.ceil(elapsed_ms)+' ms';
  return {spec,state,summary,elapsed_ms};
}
