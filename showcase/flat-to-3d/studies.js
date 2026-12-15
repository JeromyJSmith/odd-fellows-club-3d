// Shared by both indexes and the player. Stable numbers are part of the URL.
export const studies = [
  ['Exploded Building', 'Assembly', 'Bring the separated floors, glazing and roof back together above Pearl Street.'],
  ['Section Sweep', 'Sweep', 'Follow a cut across the Grand Hall as ink gives way to stained glass and wood.'],
  ['Open Section', 'Section', 'Open the long section through the lodge and explore the upper rooms at eye level.'],
  ['Build Time-Lapse', 'Sequence', 'Start with six drawings and step through the assembly of the lodge.'],
  ['Schedule Build', 'Schedule', 'Drag the programme to move the crane and assemble the building phase by phase.'],
  ['Card Model', 'Card', 'Move in from a lamp-lit study model as paper turns into finished materials.'],
  ['Sunlit Elevation', 'Sunlight', 'Watch light move across the Pearl Street elevation and enter through the central doors.']
].map(([title,short,description],i)=>{
  const number=String(i+1).padStart(2,'0');
  return {number,title,short,description,id:'study-'+number,
    url:new URL('./?study='+number,import.meta.url).href,
    image:new URL('./previews/'+number+'.webp',import.meta.url).href};
});
