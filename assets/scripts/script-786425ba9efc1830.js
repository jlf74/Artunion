
(()=>{
const root=document.getElementById('au-gallery-review');
const bank=new Map([...root.querySelector('template').content.querySelectorAll('[data-project]')].map(el=>[el.dataset.project,el]));
const grid=root.querySelector('#au-gallery-review-solid');
const ids=[...bank.keys()],tiles=new Map(ids.map(id=>{const tile=bank.get(id).cloneNode(true);if(id==='dary_2'&&!tile.querySelector('.au-case-link')){const link=document.createElement('a');link.className='au-case-link';link.dataset.reviewPage='case';link.href='#case';link.setAttribute('aria-label','Открыть видеокейс Дары Кубани 2');tile.append(link);}return[id,tile];}));
const storageKey='art-union-gallery-large-v1';
let memoryHost=window;try{if(parent!==window&&parent.location.origin===location.origin)memoryHost=parent;}catch{}
const validIds=value=>Array.isArray(value)?value.filter(id=>bank.has(id)):[];
function previousLarge(){try{const saved=sessionStorage.getItem(storageKey);if(saved)return validIds(JSON.parse(saved));}catch{}return validIds(memoryHost.__ART_UNION_LAST_LARGE__);}
function rememberLarge(value){memoryHost.__ART_UNION_LAST_LARGE__=value.slice();try{sessionStorage.setItem(storageKey,JSON.stringify(value));}catch{}}
function shuffled(value){const result=value.slice();for(let i=result.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}return result;}
const filters=root.querySelectorAll('[data-kind-filter]');
let large=[],small=[],kind='all';
function renderGrid(){
 const matches=id=>kind==='all'||tiles.get(id).dataset.kind===kind;
 const featured=large.filter(matches),regular=small.filter(matches);
 const focused=grid.contains(document.activeElement)?document.activeElement:null;
 const fragment=document.createDocumentFragment();
 function place(id,col,row,span){
  const tile=tiles.get(id);
  tile.hidden=false;
  tile.style.setProperty('--tile-column',col+' / span '+span);
  tile.style.setProperty('--tile-row',row+' / span '+span);
  fragment.append(tile);
 }
 // Each half of a desktop row holds a feature or a square of four covers.
 // On narrow screens the same DOM order gives full-width features and pairs.
 let row=1;
 while(featured.length||regular.length){
  const side=featured.length && row%4===3 ? 3 : 1;
  if(featured.length)place(featured.shift(),side,row,2);
  else placeSmall(side,row);
  placeSmall(4-side,row);
  row+=2;
 }
 function placeSmall(col,row){
  regular.splice(0,4).forEach((id,i)=>place(id,col+i%2,row+Math.floor(i/2),1));
 }
 for(const [id,tile] of tiles)if(!matches(id)){tile.hidden=true;fragment.append(tile);}
 grid.replaceChildren(fragment);
 focused?.focus({preventScroll:true});
}
function arrangeVisit(){
 const previous=new Set(previousLarge());
 const pool=shuffled(ids).sort((a,b)=>Number(previous.has(a))-Number(previous.has(b)));
 // 25 videos and 13 designs leave 20 and 12 small covers respectively.
 const pick=(category,n)=>pool.filter(id=>bank.get(id).dataset.kind===category).slice(0,n);
 large=shuffled([...pick('video',5),...pick('graphics',1)]);
 small=shuffled(ids.filter(id=>!large.includes(id)));
 for(const [id,tile] of tiles){
  const big=large.includes(id);
  tile.classList.toggle('au-big',big);
  tile.querySelector('img').sizes=big?'(max-width:600px) 88vw, (max-width:1024px) 92vw, 46vw':'(max-width:600px) 44vw, (max-width:1024px) 46vw, 23vw';
 }
 renderGrid();
 rememberLarge(large);
}
filters.forEach(button=>button.addEventListener('click',()=>{
 if(kind===button.dataset.kindFilter)return;
 kind=button.dataset.kindFilter;
 filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
 renderGrid();
}));
arrangeVisit();
// Keep image selection in sync with real card widths after filtering and resizing.
const coverSizes=new ResizeObserver(entries=>{for(const entry of entries){if(entry.contentRect.width>0)entry.target.querySelector('img').sizes=Math.ceil(entry.contentRect.width)+'px';}});
for(const tile of tiles.values())coverSizes.observe(tile);
addEventListener('pageshow',event=>{if(event.persisted)arrangeVisit();});
const airSite=root.querySelector('.au-site');
const design={gap:8,grid:false};
function apply(){airSite.style.setProperty('--gap',design.gap+'px');airSite.querySelector('.au-grid').classList.toggle('show-grid',design.grid);}
if(globalThis.Tweak){const tweak=new Tweak({container:airSite,onChange:apply});tweak.addSlider(design,'gap',{label:'Зазор по обеим осям',min:4,max:12,unit:'px'});tweak.addToggle(design,'grid',{label:'Показать колонки'});}
})();
