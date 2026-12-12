// Flight route explorer: real-Earth globe (three.js), flat map fallback. Ported from the approved mockup.
import AIRPORTS from '../data/airports.js';
import { attachAirport } from './airports.js';
const LAND_DOTS={n:36000,b64:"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pKCAEBQSAkJCWAhIAQWhKCQEhISCEBQSCkJSSAhISQWhqCQEhISCEJACCkJRSAgICQUhICQUhISiEJASAkJRSQgICQUhICQUhICSEBCSCkJBSSgICQUhICUUhKCSEJASCkJASSgIAQUhICQVhICyUBASCkJBSSgIAWWhICQVhICSUBASikJASSgIAWWhICUUhICSUBACCkJASCgIASWhICUUhIKSUBACikJBSioIASWhIAQUhICSUBACCkJBSioIASWhIAQUhICSUBACSkJBCCoIASWhKAQUhYKSVBAASkJBCSgIASWhKAAUhIISVBAASlJRASgIASWhIAAUhKISVBAASkJRACgIBQWoIAAUpKICUBACCkJBACgIRQWoIAAUpKICUBAACkBBACgIRQWoIAAUpIICUBCIClBBACgIRQWgIAAUoIIAUBCIClBBAChIBQWgIBAVgIIAUBCKClBBAChABQWgIBAVgIIAUBCKCkBBICpABQGgIBQVoIIAUAAKCkBBICpABQGgIBQVoIJAVIAKCkBBKCpABQGoABQVgIJAVICKAkBRKCoARYGoABQUgIJAVIAKAlABKCoABYGoABUEgIJQVIAKAlEBKCgABYGoABUUgAJQVAAKAlEBKCgABaGoABUVogJQVAAKAlERKCoABaCoABUUogJQUAAKAlERKioABaCoABUUogJQVAAKQFEBKigEBaCgCBQUogJQVAAKQFEBKihEBeCgCBQQoiJUVACKSEERKihEBaCoCBQQoiJUUAiKSEERKiAERaCoCBSQgiJUUAwKSEERKCAERaCoGBSQgiJUQAwKwFERKCAERaigGBSQgiJQQAgKQEExKCAEBaiAGBSQoyJQQAgKQFExKCAFBaiAGBSQgiJQQAwKQEExKCAFRaCAGBSRgmJQQAwKQAExKCAFRaiAGBSAg2JQQAoKUAExKCAFRaCAEBSAgmJUQAqKUAExKCAFRaiAEBSAAmJUQAqKUAEhKAAFxaiAFBSBA2JUQAqKQAEhKAAFhKiAFBSAAmJUAIqKQAEhKgBFhKCAFBWBA0JQAAoKQQEpKAAFxKCAFBSAAkJQAIoIQQEpKAAHxKAAFBSAAlJQAAoIQQEpKAAFxKAAFBWCAlJQAAoIQQEoKAAFxKAAFBSCAlJQAAoIQQEoKAAFpKAAFBCCAlBQAAoIQQEoKABFpKAAFBCCAlBQAAoIQQEoIARFoKAAFBCCIlBQAApIQQEoIARFoKAIFBCCAlBQAIpAQQEoIARFoKAIFJGCAlBACIpCQQEoIAQFoKAAFIGCAlBACIpCQREoIgUFoKAAFIWCAlBACApAQQEoAgUFoIgQFIWCIlBECApAQQEoAgUFoIgQFIGCIlBECgpAEQEoCgUFoIgQFICCIlAUCgpAEQE4CgVFoIgUFICiIlAUCgpAEQEoAgVFompWVtp62tv/+////////////a29PaUnInAEiopAUSkoAkVEoCgUFIEiAlAEiohAUSgoAkUEoAgUFIGiElAEioxAUSgoAkUEoAgUEYGiEFAEighAUSgoAkUEoAgUEYGiEFAEighAESgiAkUloAgUEYGiUEAEighAESgiAkUhoAgUEYEiUEQEigpAESgiAkWhiAgUEYEiUEQEikJAESgiAkWhiAgUEYAiUEQEikJQESgiAkWgiAgUBaAiUEQEjkIRESgiQkWgiAgUBaAiUEQEjkARESgKQkWgiAgUhaAiUESEikARESgKQEWgiAgUgSIiUBSEikARESgKQEWgiAgVgSIiUBSEikARESgKRUWgCAgVgSIiUBSEikARECoCRUSgKAgVgSIgUBSAikARECoCRUSgKAgVgSIgUASKiEARECoCRUCgKAgVgSIgVASKiEARECoCRUCgCBwRgSIgVASKgEARECICRUCgCBQRgSIgVASKgEARECICRUCoCBQBgSIgVASKgEAROCICRUCoCBQBgSIgRASKgEARKCICRUCoCBQBgSJgRASKgFARKAICRUCICBQBgSJgRASKgFARKAICRcCICBQBgSJQBASKgBARKAICRcCICBQBoSJQBASKgBARKAICRYAICBQBISJQBASKgBERKAICRaAICBQBISJQBASKgBEQKAJCRKAICBQBIyJQBASKABEQKAJCRKAICBQBIyBQBASIABEQKAJCRKAICBQBIiBQAISIQBEQKABGQKAICBABIiBQAISIQBEQKABEQKAACBCBIiBQAISAQAEQIABEQKAACBGBAiBAAIiAQAEQIABEQKAACAGBAiBAAAiAAAEQIgIEQIAAEAEBAiBAAAiAAAEQAgAEQAAAEAABAiAAAAiAAAEgAAAEQAAAEAgBAiAAAAiAAAEgAAAEQAAAEAABAmAAAAiAAAEgAAIEQAAAEAABAkAAAAiAAAAgAAIEwAAAEAABAkAAAAiAAAAgEAIEgAAAEAgBAEAABAgAAAAgEAIEgAAAEAABAEAAAAgAAQAgEAAAgAAAAAAAAEAgAAAAAQAgAAAAgAAAAAAAAEAgAAAAAQAgAAAAgAAAAAACAEAAAAAAAQAAAAAAgEAAAAACAEAAAAAAAQAAAAQAgAAAAAACAQAABAAAAQAAAAQAAAAIAAACAQAACAAAAQAAAAQCAAAIAAACAAAACAAAAQAAAAQCAAAAAAACAAAACAQAAAAAAAQAAAAACAACAAAACAAAAAAAAAQAAAAQCAAAAAAACAAAACAQAAQAAAAQAAAAAAAACAAAACAQAAAAAAAQAAAAQCAAAAAAACAAAAAAAAAQAAAAQAAAAAAAACAAAAAAAAAQAAAAQAAAAAAAACAAAACAAAAQAAAAQAAAAAAAACAAAACAAAAAAAAAQAAAAAABACAAAACAAAAAAAAAQAAAAAABAAAAAACAAAAAAAAAAAAAAAABAAAAAACAAAAAAAIAAAAAAAABAAAAAAAAAAAAAAIAAAAACAABAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAABAAAAAAAAAAAAAAIAAAAAAAAAAAAABAAAAAAAAAIAAAAAAAABAAAABAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"};

/** root: the shadow root holding the explorer markup; assets: URL folder with earth-2k.jpg and earth-4k.jpg */
export async function initGlobe(root,assets){

/* ---------- data (example schedules for the demo) ---------- */
const AP={};AIRPORTS.forEach(x=>{AP[x[0]]={n:(x[2]||x[1]).split(',')[0].replace(/\s*\(.*$/,''),lat:x[4],lon:x[5],tz:Math.round(x[5]/15)};});
// shortcut: no flight data source yet, so routes are great-circle estimates via big hubs; replace with real schedules when an API is connected
const HUBS=['DXB','DOH','IST','AUH','FRA','LHR','CDG','AMS','SIN','HKG','JFK','ICN','ADD','BKK','DEL','ORD'];
const D2R=Math.PI/180;
function km(a,b){const p=AP[a],q=AP[b],dl=(q.lat-p.lat)*D2R,dn=(q.lon-p.lon)*D2R;const h=Math.sin(dl/2)**2+Math.cos(p.lat*D2R)*Math.cos(q.lat*D2R)*Math.sin(dn/2)**2;return 12742*Math.asin(Math.sqrt(h));}
const blockMin=k=>Math.round((k/760*60+40)/5)*5; // shortcut: distance-based block time for the demo, replace with real schedules from the admin
function hash(s){let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;}
function build(code,path,seed){
  const legs=[],lays=[];let t=360+(hash(seed)%64)*15;// local departure minute at origin
  const dep0=t;let elapsed=0;
  for(let i=0;i<path.length-1;i++){
    const a=path[i],b=path[i+1],dur=blockMin(km(a,b));
    if(i>0){const lay=120;lays.push(lay);t+=lay;elapsed+=lay;}
    const dep=t,arr=t+dur+(AP[b].tz-AP[a].tz)*60;legs.push({a,b,dep,arr,dur});t=arr;elapsed+=dur;
  }
  return {code:path.length>2?path[1]:'Direct',air:code,path,legs,lays,total:elapsed,dep:dep0,arr:t,dayShift:Math.floor(t/1440)};
}
function options(o,d){
  const out=[],dist=km(o,d);if(o===d)return out;
  if(dist<15500)out.push(build('Nonstop route',[o,d],o+d));
  const far=h=>h!==o&&h!==d&&km(o,h)>200&&km(h,d)>200;
  HUBS.forEach(h=>{if(!far(h))return;const det=(km(o,h)+km(h,d))/dist;if(det<1.2)out.push(build('Via '+AP[h].n,[o,h,d],o+d+h));});
  if(!out.length){const h=HUBS.filter(far).sort((x,y)=>(km(o,x)+km(x,d))-(km(o,y)+km(y,d)))[0];out.push(build('Via '+AP[h].n,[o,h,d],o+d+h));}
  return out.sort((x,y)=>(x.path.length-y.path.length)||(x.total-y.total)).slice(0,4);
}
const hm=m=>`${Math.floor(m/60)}h ${String(m%60).padStart(2,'0')}m`;
const clock=m=>{m=((m%1440)+1440)%1440;return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');};
const plus=m=>{const d=Math.floor(m/1440);return d>0?`<sup>+${d}</sup>`:'';};
const fmtKm=k=>Math.round(k/10)*10;

/* ---------- self-check of the schedule maths ---------- */
{const o=build('QR',['DXB','DOH','IST'],'x');console.assert(o.legs.length===2&&o.lays.length===1&&o.total===o.legs[0].dur+o.legs[1].dur+o.lays[0],'total = legs + layover');
 console.assert(options('DXB','IST').every(x=>x.path[0]==='DXB'&&x.path.at(-1)==='IST'),'paths start and end right');
 console.assert(Math.abs(km('DXB','IST')-3000)<150,'DXB-IST ~3000 km');}

/* ---------- land dots (Fibonacci sphere, land mask from Natural Earth 110m) ---------- */
const bits=Uint8Array.from(atob(LAND_DOTS.b64),c=>c.charCodeAt(0)),NDOT=LAND_DOTS.n,GA=Math.PI*(3-Math.sqrt(5));
function landDots(step){const out=[];let k=0;for(let i=0;i<NDOT;i++)if(bits[i>>3]>>(i&7)&1){if(k++%step)continue;const y=1-(i+.5)/NDOT*2,th=i*GA;out.push(Math.asin(y)/D2R,(((th/D2R)%360)+540)%360-180);}return out;}// [lat,lon,...]

/* ---------- environment ---------- */
const phone=matchMedia('(max-width:899px)').matches;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const saveData=navigator.connection&&navigator.connection.saveData;
function hasGL(){try{const c=document.createElement('canvas');return !!(c.getContext('webgl2')||c.getContext('webgl'));}catch(e){return false;}}
let style=new URLSearchParams(location.search).get('style')==='dots'?'dots':'real';
let mode=(new URLSearchParams(location.search).get('view')==='flat'||!hasGL()||saveData)?'flat':'globe';

/* ---------- UI state ---------- */
const $root=root,$=id=>$root.getElementById(id);
const S={o:'DXB',d:'IST',opts:[],sel:0};
const acF=attachAirport($('from'),()=>setRoute()),acT=attachAirport($('to'),()=>setRoute());acF.set('DXB');acT.set('IST');

function renderList(){
  const o=S.opts;
  $('olist').innerHTML=o.map((x,i)=>{
    const stops=x.path.length-2;
    const segs=[];let acc=0;x.legs.forEach((l,j)=>{if(j){const w=x.lays[j-1];segs.push(`<i class="lay" style="left:${acc/x.total*100}%;width:${w/x.total*100}%"></i><b style="left:${acc/x.total*100}%"></b>`);acc+=w;}segs.push(`<i style="left:${acc/x.total*100}%;width:${l.dur/x.total*100}%"></i>`);acc+=l.dur;});
    segs.push(`<b style="left:0"></b><b style="left:100%"></b>`);
    const legs=x.legs.map((l,j)=>(j?`<li class="lay"><span>Change planes in ${AP[l.a].n}</span><span class="d">time varies</span></li>`:'')+
      `<li><span class="r">${AP[l.a].n} → ${AP[l.b].n}</span><span class="d">${hm(l.dur)}</span><span class="t">${l.a} – ${l.b} · about ${hm(l.dur)}</span></li>`).join('');
    return `<li class="opt" data-sel="${i===S.sel}"><button class="pick" type="button" data-i="${i}" aria-expanded="${i===S.sel}">
      <span class="mono${x.code.length>3?' sm':''}">${x.code}</span><span class="air">${x.air}</span><span class="dur">${hm(x.total)}</span>
      <span class="times">${x.path.join(' – ')} · approximate</span>
      <span class="stops ${stops?'':'direct'}">${stops?`1 stop · ${x.path[1]}`:'Nonstop'}</span>
      <span class="mini" aria-hidden="true">${segs.join('')}</span></button>
      <div class="detail"><div><ul class="legs">${legs}</ul><a class="btn btn-primary" href="#flForm">Send this route to us</a></div></div></li>`;
  }).join('');
}
$('olist').addEventListener('click',e=>{const b=e.target.closest('.pick');if(!b)return;select(+b.dataset.i);});
function select(i){
  S.sel=i;$root.querySelectorAll('.opt').forEach((li,j)=>{li.dataset.sel=j===i;li.querySelector('.pick').setAttribute('aria-expanded',j===i);});
  const x=S.opts[i],stops=x.path.length-2;
  $('fTime').textContent=hm(x.total);
  $('fTimeL').textContent=stops?`About this long ${x.air.replace(/^Via/,'via')}, with a 2 h connection`:'Approximate nonstop flying time';
  $('tlAir').textContent=x.air;
  $('tlSum').textContent=stops?`${hm(x.total)} · ${hm(x.lays[0])} in ${AP[x.path[1]].n}`:`${hm(x.total)} · nonstop`;
  // journey bar
  let acc=0,h='',tk=`<span>${x.path[0]}</span>`;
  x.legs.forEach((l,j)=>{if(j){const w=x.lays[j-1];h+=`<i class="lay" style="left:${acc/x.total*100}%;width:${w/x.total*100}%"></i>`;tk+=`<span style="left:${(acc+w/2)/x.total*100}%">${l.a}</span>`;acc+=w;}h+=`<i style="left:${acc/x.total*100}%;width:${l.dur/x.total*100}%"></i>`;acc+=l.dur;});
  tk+=`<span style="left:100%">${x.path.at(-1)}</span>`;
  $('bar').innerHTML=h+'<div class="fill" id="fill"></div>';$('ticks').innerHTML=tk;
  view.show(x);
}
function setRoute(){
  const o=$('from').dataset.code||S.o,d=$('to').dataset.code||S.d;
  if(o===d){acF.set(S.o);acT.set(S.d);return;}// same airport twice: keep the last route
  S.o=o;S.d=d;S.opts=options(S.o,S.d);S.sel=0;
  $('tFrom').textContent=AP[S.o].n;$('tTo').textContent=AP[S.d].n;
  $('fDist').textContent=fmtKm(km(S.o,S.d)).toLocaleString('en')+' km';
  renderList();select(0);
}

$('replay').onclick=()=>view.replay();
$('cue').onclick=e=>{e.preventDefault();$('ways').scrollIntoView({behavior:reduce?'auto':'smooth'});};

/* ---------- shared animation timeline for an itinerary ---------- */
// returns {legT:[[start,end]], layT:[[start,end]], end, journeyAt(t)->fraction of journey time}
function timeline(x,angles){
  const legT=[],layT=[];let t=0;
  x.legs.forEach((l,j)=>{if(j){layT.push([t,t+1.1]);t+=1.1;}const d=1.4+1.3*Math.min(1,angles[j]/1.4);legT.push([t,t+d]);t+=d;});
  const journeyAt=tt=>{let acc=0;for(let j=0;j<x.legs.length;j++){if(j){const[s,e]=layT[j-1],w=x.lays[j-1];if(tt<e)return(acc+w*Math.max(0,(tt-s)/(e-s)))/x.total;acc+=w;}const[s,e]=legT[j],w=x.legs[j].dur;if(tt<e)return(acc+w*Math.max(0,(tt-s)/(e-s)))/x.total;acc+=w;}return 1;};
  return {legT,layT,end:t,journeyAt};
}
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const easeOut=t=>1-Math.pow(1-t,3);
const vecOf=(lat,lon)=>[Math.cos(lat*D2R)*Math.sin(lon*D2R),Math.sin(lat*D2R),Math.cos(lat*D2R)*Math.cos(lon*D2R)];
function slerp(a,b,t){const d=Math.min(1,Math.max(-1,a[0]*b[0]+a[1]*b[1]+a[2]*b[2])),w=Math.acos(d);if(w<1e-6)return a.slice();const s=Math.sin(w),k1=Math.sin((1-t)*w)/s,k2=Math.sin(t*w)/s;return[a[0]*k1+b[0]*k2,a[1]*k1+b[1]*k2,a[2]*k1+b[2]*k2];}
const angBetween=(a,b)=>Math.acos(Math.min(1,Math.max(-1,a[0]*b[0]+a[1]*b[1]+a[2]*b[2])));

/* ---------- overlay labels (shared by globe and flat map) ---------- */
const labels=$('labels');
const PLANE=`<svg class="plane" viewBox="0 0 24 24" aria-hidden="true"><path fill="#182048" d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" transform="rotate(90 12 12)"/></svg>`;
function makeOverlay(x){
  labels.innerHTML='';
  const mk=x.path.map((c,i)=>{const hub=i>0&&i<x.path.length-1;const el=document.createElement('div');el.className='mk'+(hub?' hub':'');
    const sub=hub?'Change planes':i===0?'Departure':'Arrival';
    el.innerHTML=`<div class="ring"></div><div class="dot"></div><div class="tag"><b>${c}</b> ${AP[c].n}<small>${sub}</small></div>`;labels.appendChild(el);return el;});
  const pills=x.legs.map(l=>{const p=document.createElement('div');p.className='pill hide';p.textContent=hm(l.dur);labels.appendChild(p);return p;});
  labels.insertAdjacentHTML('beforeend',PLANE);
  return {mk,pills,plane:labels.querySelector('.plane')};
}
// label goes on the side away from its neighbouring airport, unless that runs off the canvas
function sideTags(mk,sx,W){mk.forEach((m,i)=>{const x=sx[i],w=(m._w||(m._w=m.querySelector('.tag').offsetWidth))+18;let left=sx[i===0?1:i-1]>x;if(left&&x-w<0)left=false;else if(!left&&x+w>W)left=true;m.querySelector('.tag').classList.toggle('left',left);});}
const place=(el,x,y)=>{el.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;};

/* ---------- 3D globe ---------- */
async function createGlobe(canvas){
  const THREE=await import('three');
  const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'});
  const DPR=Math.min(devicePixelRatio||1,phone?1.5:2);renderer.setPixelRatio(DPR);
  const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(32,1,.1,100);
  const globe=new THREE.Group();scene.add(globe);
  const V=(lat,lon,r=1)=>{const v=vecOf(lat,lon);return new THREE.Vector3(v[0]*r,v[1]*r,v[2]*r);};

  // ocean sphere: pale centre, sky rim
  const ocean=new THREE.Mesh(new THREE.SphereGeometry(1,phone?64:96,phone?48:64),new THREE.ShaderMaterial({
    vertexShader:`varying vec3 vN;void main(){vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 vN;void main(){float f=1.-max(dot(vN,vec3(0,0,1)),0.);vec3 c=mix(vec3(.972,.982,.993),vec3(.72,.86,.96),pow(f,2.2));c=mix(c,vec3(1.),.35*pow(max(dot(vN,normalize(vec3(-.5,.6,.6))),0.),6.));gl_FragColor=vec4(c,1.);}`}));globe.add(ocean);
  // atmosphere halo
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(1.1,64,48),new THREE.ShaderMaterial({side:THREE.BackSide,transparent:true,depthWrite:false,
    vertexShader:`varying vec3 vN;void main(){vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 vN;void main(){float i=pow(max(.72-dot(vN,vec3(0,0,-1)),0.),2.6);gl_FragColor=vec4(.05,.55,.85,i*.38);}`})));
  // land dots
  const ll=landDots(phone?2:1),pos=new Float32Array(ll.length/2*3);
  for(let i=0;i<ll.length;i+=2){const v=vecOf(ll[i],ll[i+1]);pos.set([v[0]*1.002,v[1]*1.002,v[2]*1.002],i/2*3);}
  const dg=new THREE.BufferGeometry();dg.setAttribute('position',new THREE.BufferAttribute(pos,3));
  const dotMat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uSize:{value:(phone?3.4:2.6)*DPR},uH:{value:1}},
    vertexShader:`uniform float uSize;uniform float uH;varying float vF;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);vF=dot(normalize(normalMatrix*position),normalize(-mv.xyz));gl_PointSize=uSize*uH*3.2/-mv.z;gl_Position=projectionMatrix*mv;}`,
    fragmentShader:`varying float vF;void main(){vec2 p=gl_PointCoord-.5;float d=length(p);if(d>.5)discard;float a=smoothstep(.5,.32,d)*smoothstep(.02,.5,vF);gl_FragColor=vec4(mix(vec3(.58,.64,.72),vec3(.09,.13,.28),.35),a*.9);}`});
  const dots=new THREE.Points(dg,dotMat);globe.add(dots);
  // real Earth: NASA Blue Marble, lit softly from the upper left with a sky-blue rim
  const earthMat=new THREE.ShaderMaterial({uniforms:{map:{value:null}},
    vertexShader:`varying vec2 vUv;varying vec3 vN;void main(){vUv=uv;vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`uniform sampler2D map;varying vec2 vUv;varying vec3 vN;void main(){vec3 c=texture2D(map,vUv).rgb;float l=.62+.55*max(dot(vN,normalize(vec3(-.45,.5,.75))),0.);c*=l;
      float f=pow(1.-max(dot(vN,vec3(0,0,1)),0.),2.6);c=mix(c,vec3(.55,.8,1.),f*.7);gl_FragColor=vec4(c,1.);}`});
  const earth=new THREE.Mesh(new THREE.SphereGeometry(1,phone?64:128,phone?48:96),earthMat);
  earth.rotation.y=-Math.PI/2;// three's sphere UVs start at lon -90 in this file's convention
  earth.visible=false;globe.add(earth);
  let texP=null;
  function setStyle(sty){
    if(sty==='real'&&!texP)texP=new THREE.TextureLoader().loadAsync(assets+(phone?'earth-2k.jpg':'earth-4k.jpg')).then(t=>{t.anisotropy=renderer.capabilities.getMaxAnisotropy();earthMat.uniforms.map.value=t;}).catch(e=>{console.error(e);});
    const apply=()=>{const real=sty==='real'&&!!earthMat.uniforms.map.value;earth.visible=real;ocean.visible=dots.visible=!real;style=real?'real':'dots';recolor();};
    apply();if(sty==='real')texP.then(apply);
  }

  // arcs
  const arcGroup=new THREE.Group();globe.add(arcGroup);
  const arcMat=(color,alpha,glow)=>new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uP:{value:0},uT:{value:0},uC:{value:new THREE.Color(color)},uA:{value:alpha},uDone:{value:0}},
    vertexShader:`varying float vU;void main(){vU=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`uniform float uP,uT,uA,uDone;uniform vec3 uC;varying float vU;void main(){if(vU>uP)discard;
      float head=smoothstep(uP-.12,uP,vU)*(1.-uDone);
      float flow=uDone*smoothstep(.0,.06,fract(vU*4.-uT*.35))*smoothstep(.16,.06,fract(vU*4.-uT*.35));
      float tail=smoothstep(.0,.04,vU);
      vec3 c=mix(uC,vec3(.6,.9,1.),head*.8+flow*.6);
      gl_FragColor=vec4(c,uA*tail*(1.+head${glow?'*1.5':''}));}`});
  const COL={dots:{core:'#0369A1',glow:'#38BDF8',ga:.16,ground:0x64748B},real:{core:'#BAE6FD',glow:'#38BDF8',ga:.38,ground:0xFFFFFF}};
  let legs=[];
  function recolor(){const c=COL[style];legs.forEach(L=>{L.mats[0].uniforms.uC.value.set(c.core);if(L.mats[1]){L.mats[1].uniforms.uC.value.set(c.glow);L.mats[1].uniforms.uA.value=c.ga;}L.ground.material.color.set(c.ground);});}
  function buildArcs(x){
    arcGroup.children.forEach(m=>{m.geometry.dispose();m.material.dispose();});arcGroup.clear();
    const legs=x.legs.map(l=>{
      const a=vecOf(AP[l.a].lat,AP[l.a].lon),b=vecOf(AP[l.b].lat,AP[l.b].lon),ang=angBetween(a,b),h=Math.min(.34,.07+ang*.2);
      const pts=[],ground=[];for(let i=0;i<=96;i++){const t=i/96,v=slerp(a,b,t),r=1+h*Math.sin(Math.PI*t);pts.push(new THREE.Vector3(v[0]*r,v[1]*r,v[2]*r));ground.push(new THREE.Vector3(v[0]*1.003,v[1]*1.003,v[2]*1.003));}
      const curve=new THREE.CatmullRomCurve3(pts);
      const core=new THREE.Mesh(new THREE.TubeGeometry(curve,160,phone?.006:.0048,8),arcMat(COL[style].core,1,false));
      arcGroup.add(core);let glow=null;
      if(!phone){glow=new THREE.Mesh(new THREE.TubeGeometry(curve,120,.016,8),arcMat(COL[style].glow,COL[style].ga,true));arcGroup.add(glow);}
      const gl=new THREE.Line(new THREE.BufferGeometry().setFromPoints(ground),new THREE.LineDashedMaterial({color:COL[style].ground,dashSize:.012,gapSize:.012,transparent:true,opacity:0}));
      gl.computeLineDistances();arcGroup.add(gl);
      return {curve,mats:[core.material,glow&&glow.material].filter(Boolean),ground:gl,ang,apex:curve.getPoint(.5)};
    });
    return legs;
  }

  // view state: centre lat/lon + distance; drag with inertia; eased fly-to
  const st={lat:20,lon:95,dist:4.6,vLon:0,vLat:0,fly:null,drag:false};
  function flyTo(lat,lon,dist,dur){
    if(reduce||!dur){Object.assign(st,{lat,lon,dist,fly:null});return;}
    let dl=((lon-st.lon+540)%360)-180;st.fly={t0:performance.now(),dur,from:{lat:st.lat,lon:st.lon,dist:st.dist},to:{lat,lon:st.lon+dl,dist}};st.vLon=st.vLat=0;
  }
  let lastX=0,lastY=0,lastT=0;
  canvas.addEventListener('pointerdown',e=>{st.drag=true;st.fly=null;lastX=e.clientX;lastY=e.clientY;lastT=performance.now();canvas.setPointerCapture(e.pointerId);canvas.classList.add('drag');$('hint').classList.add('hide');});
  canvas.addEventListener('pointermove',e=>{if(!st.drag)return;const k=1.9/canvas.clientHeight*(st.dist/3.4)/D2R*.55,now=performance.now(),dt=Math.max(8,now-lastT);
    const dLon=-(e.clientX-lastX)*k,dLat=(e.clientY-lastY)*k;st.lon+=dLon;st.lat=Math.max(-65,Math.min(70,st.lat+dLat));st.vLon=dLon/dt*16.7;st.vLat=dLat/dt*16.7;lastX=e.clientX;lastY=e.clientY;lastT=now;});
  const up=()=>{st.drag=false;canvas.classList.remove('drag');if(performance.now()-lastT>80)st.vLon=st.vLat=0;};
  canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up);

  function resize(){const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();dotMat.uniforms.uH.value=h/900;}
  new ResizeObserver(resize).observe(canvas);resize();

  let ov=null,tl=null,t0=0,x0=null;
  function show(x){
    x0=x;legs=buildArcs(x);ov=makeOverlay(x);
    tl=timeline(x,legs.map(l=>l.ang));
    // frame every airport on the route
    const vs=x.path.map(c=>vecOf(AP[c].lat,AP[c].lon));const c=vs.reduce((s,v)=>[s[0]+v[0],s[1]+v[1],s[2]+v[2]],[0,0,0]);const n=Math.hypot(...c);const cn=c.map(q=>q/n);
    const spread=Math.max(...vs.map(v=>angBetween(v,cn)));
    let lat=Math.asin(cn[1])/D2R-14,lon=Math.atan2(cn[0],cn[2])/D2R;
    if(!canvas.clientHeight)pending=true;// hidden page view: re-run once the globe is on screen
    const aspect=canvas.clientHeight?canvas.clientWidth/canvas.clientHeight:1.6,dist=Math.min(7.5,(3.55+spread*2.2)/Math.min(1,aspect));
    flyTo(lat,lon,dist,first?2600:1500);
    t0=performance.now()+(reduce?-1e6:(first?1500:700));first=false;
  }
  let first=true;
  const tmp=new THREE.Vector3(),camDir=new THREE.Vector3();
  function project(v3,out){tmp.copy(v3).applyMatrix4(globe.matrixWorld);const facing=tmp.clone().normalize().dot(camDir.copy(camera.position).sub(tmp).normalize());tmp.project(camera);out.x=(tmp.x*.5+.5)*canvas.clientWidth;out.y=(-tmp.y*.5+.5)*canvas.clientHeight;out.vis=facing>.05;return out;}
  const P={},Q={},sx=[];
  let visible=true,pending=false;new IntersectionObserver(es=>{visible=es[0].isIntersecting;if(visible&&pending&&x0){pending=false;resize();show(x0);}}).observe(canvas);
  let last=performance.now();
  function frame(now){
    requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000);last=now;
    if(!visible||document.hidden||canvas.hidden)return;
    if(st.fly){const f=st.fly,k=Math.min(1,(now-f.t0)/f.dur),e=ease(k);st.lat=f.from.lat+(f.to.lat-f.from.lat)*e;st.lon=f.from.lon+(f.to.lon-f.from.lon)*e;
      st.dist=f.from.dist+(f.to.dist-f.from.dist)*e+Math.sin(Math.PI*e)*.5*(Math.abs(f.to.lon-f.from.lon)>40?1:.35);if(k>=1)st.fly=null;}
    else if(!st.drag&&(Math.abs(st.vLon)+Math.abs(st.vLat)>.001)){st.lon+=st.vLon;st.lat=Math.max(-65,Math.min(70,st.lat+st.vLat));const d=Math.pow(.93,dt*60);st.vLon*=d;st.vLat*=d;}
    globe.rotation.set(st.lat*D2R,-st.lon*D2R,0,'XYZ');
    camera.position.set(0,0,st.dist);camera.lookAt(0,0,0);
    scene.updateMatrixWorld();
    if(tl){
      const t=(now-t0)/1000;let planeLeg=-1,planeT=0;
      legs.forEach((L,j)=>{const[s,e]=tl.legT[j],k=Math.max(0,Math.min(1,(t-s)/(e-s))),p=easeOut(k)*.5+k*.5;
        L.mats.forEach(m=>{m.uniforms.uP.value=k>=1?1.001:p;m.uniforms.uT.value=now/1000;m.uniforms.uDone.value=t>=tl.end?Math.min(1,(t-tl.end)/.6):0;});
        L.ground.material.opacity=.45*Math.min(1,Math.max(0,(t-s)/.4));
        if(t>=s&&t<e){planeLeg=j;planeT=Math.min(1,p);}
        project(L.apex,P);place(ov.pills[j],P.x,P.y-16);ov.pills[j].classList.toggle('hide',!(P.vis&&L.ang>.25&&t>s+(e-s)*.45));
      });
      x0.path.forEach((c,i)=>{project(V(AP[c].lat,AP[c].lon,1.004),P);place(ov.mk[i],P.x,P.y);
        const shown=i===0?t>-.2:i===x0.path.length-1?t>=tl.end-.25:t>=tl.legT[i-1][1]-.1;ov.mk[i].classList.toggle('hide',!(P.vis&&shown));
        sx[i]=P.x;});
      sideTags(ov.mk,sx,canvas.clientWidth);
      if(planeLeg>=0){const L=legs[planeLeg],a=L.curve.getPoint(planeT),b=L.curve.getPoint(Math.min(1,planeT+.01));
        project(a,P);project(b,Q);place(ov.plane,P.x,P.y);ov.plane.style.transform+=` rotate(${Math.atan2(Q.y-P.y,Q.x-P.x)}rad)`;ov.plane.classList.toggle('hide',!P.vis||t<tl.legT[0][0]);}
      else ov.plane.classList.add('hide');
      const fill=$('fill');if(fill)fill.style.width=(tl.journeyAt(Math.max(0,t))*100).toFixed(2)+'%';
    }
    renderer.render(scene,camera);
  }
  requestAnimationFrame(frame);
  return {show,setStyle,replay(){t0=performance.now()+300;},hide(h){canvas.hidden=h;}};
}

/* ---------- flat map fallback (2D canvas, no WebGL needed) ---------- */
function createFlat(canvas){
  const ctx=canvas.getContext('2d'),dots=landDots(1),sx=[];let x0=null,t0=0,vw=null;
  function fit(x){const lats=x.path.map(c=>AP[c].lat),lons=x.path.map(c=>AP[c].lon);
    const cLon=(Math.min(...lons)+Math.max(...lons))/2,cLat=(Math.min(...lats)+Math.max(...lats))/2,w=canvas.clientWidth,h=canvas.clientHeight;
    let span=Math.max(72,(Math.max(...lons)-Math.min(...lons))*1.7,(Math.max(...lats)-Math.min(...lats))*1.9*w/h);span=Math.min(360,span);
    const s=w/span;return{cLon,cLat:Math.max(-50,Math.min(55,cLat)),s};}
  const px=(lat,lon)=>[canvas.clientWidth/2+(lon-vw.cLon)*vw.s,canvas.clientHeight/2-(lat-vw.cLat)*vw.s];
  function legPts(l){const a=vecOf(AP[l.a].lat,AP[l.a].lon),b=vecOf(AP[l.b].lat,AP[l.b].lon),o=[];for(let i=0;i<=64;i++){const v=slerp(a,b,i/64);o.push(px(Math.asin(v[1])/D2R,Math.atan2(v[0],v[2])/D2R));}
    // lift the path a little so it reads as a flight, not a road
    const ang=angBetween(a,b);return o.map(([X,Y],i)=>[X,Y-Math.sin(Math.PI*i/64)*Math.min(60,ang*40*vw.s/6)]);}
  let ov=null,tl=null,paths=[];
  function show(x){x0=x;ov=makeOverlay(x);resize();tl=timeline(x,x.legs.map(l=>angBetween(vecOf(AP[l.a].lat,AP[l.a].lon),vecOf(AP[l.b].lat,AP[l.b].lon))));t0=performance.now()+(reduce?-1e6:300);}
  function resize(){const d=Math.min(devicePixelRatio||1,2);canvas.width=canvas.clientWidth*d;canvas.height=canvas.clientHeight*d;ctx.setTransform(d,0,0,d,0,0);if(x0){vw=fit(x0);paths=x0.legs.map(legPts);}}
  new ResizeObserver(resize).observe(canvas);
  function frame(now){requestAnimationFrame(frame);if(canvas.hidden||!x0||!vw)return;const t=(now-t0)/1000,W=canvas.clientWidth,H=canvas.clientHeight;
    ctx.clearRect(0,0,W,H);ctx.fillStyle='#A3B1C4';const r=Math.max(.9,Math.min(2,vw.s*.3));
    for(let i=0;i<dots.length;i+=2){const[X,Y]=px(dots[i],dots[i+1]);if(X>-4&&X<W+4&&Y>-4&&Y<H+4){ctx.beginPath();ctx.arc(X,Y,r,0,6.283);ctx.fill();}}
    let plane=null;
    paths.forEach((p,j)=>{const[s,e]=tl.legT[j],k=Math.max(0,Math.min(1,(t-s)/(e-s))),n=Math.max(1,Math.round(easeOut(k)*64));
      ctx.lineCap='round';ctx.strokeStyle='rgba(56,189,248,.25)';ctx.lineWidth=8;ctx.beginPath();p.slice(0,n+1).forEach(([X,Y],i)=>i?ctx.lineTo(X,Y):ctx.moveTo(X,Y));ctx.stroke();
      ctx.strokeStyle='#0369A1';ctx.lineWidth=2.5;ctx.stroke();
      if(k>0&&k<1)plane=[p[n],p[Math.min(64,n+1)]];
      const m=p[32];place(ov.pills[j],m[0],m[1]-16);ov.pills[j].classList.toggle('hide',k<.45||Math.hypot(p[64][0]-p[0][0],p[64][1]-p[0][1])<170);});
    x0.path.forEach((c,i)=>{const[X,Y]=px(AP[c].lat,AP[c].lon);place(ov.mk[i],X,Y);const shown=i===0||(i===x0.path.length-1?t>=tl.end-.25:t>=tl.legT[i-1][1]-.1);ov.mk[i].classList.toggle('hide',!shown);sx[i]=X;});
    sideTags(ov.mk,sx,W);
    if(plane&&plane[0]){place(ov.plane,plane[0][0],plane[0][1]);ov.plane.style.transform+=` rotate(${Math.atan2(plane[1][1]-plane[0][1],plane[1][0]-plane[0][0])}rad)`;ov.plane.classList.remove('hide');}else ov.plane.classList.add('hide');
    const fill=$('fill');if(fill)fill.style.width=(tl.journeyAt(Math.max(0,t))*100).toFixed(2)+'%';}
  requestAnimationFrame(frame);
  return {show,replay(){t0=performance.now()+200;},hide(h){canvas.hidden=h;}};
}

/* ---------- boot ---------- */
const flat=createFlat($('flat'));
let globe=null;
const view={show(x){(mode==='globe'&&globe?globe:flat).show(x);},replay(){(mode==='globe'&&globe?globe:flat).replay();}};
async function setMode(m){
  if(m==='globe'&&!globe){try{globe=await createGlobe($('globe'));globe.setStyle(style);}catch(e){console.error(e);m='flat';}}
  mode=m;$('globe').hidden=m!=='globe';$('flat').hidden=m!=='flat';$('hint').hidden=m!=='globe';
  document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===m));
  if(S.opts.length)view.show(S.opts[S.sel]);
}
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>setMode(b.dataset.mode));
document.querySelectorAll('[data-style]').forEach(b=>b.onclick=async()=>{if(mode!=='globe')await setMode('globe');globe&&globe.setStyle(b.dataset.style);document.querySelectorAll('[data-style]').forEach(x=>x.setAttribute('aria-pressed',x===b));});
document.querySelectorAll('[data-style]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.style===style));
await setMode(mode);
setRoute();
}
