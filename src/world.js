export const WORLD={width:2200,height:1600};
export function seededRandom(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
export function makeForest(seed=82417){const r=seededRandom(seed),trees=[];for(let i=0;i<260;i++){const x=40+r()*2120,y=40+r()*1520;if(x>650&&x<1500&&y>390&&y<1220)continue;trees.push({x,y,scale:.7+r()*.65,variant:i%4,shade:i%3})}const flowers=Array.from({length:110},()=>({x:620+r()*900,y:400+r()*800,tone:Math.floor(r()*4)}));return{trees,flowers}}
export function normalizeVector(x,y){const l=Math.hypot(x,y);return l?{x:x/l,y:y/l}:{x:0,y:0}}
export function clamp(v,min,max){return Math.max(min,Math.min(max,v))}