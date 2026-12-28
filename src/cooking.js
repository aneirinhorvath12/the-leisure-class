const el=id=>document.getElementById(id)
const dishKey=new URLSearchParams(location.search).get('recipe')
const variation = {
  jok: document.querySelector("[data-jok]")?.dataset.jok,
  'khao-tom': document.querySelector('[data-breakfast]')?.dataset.breakfast,
  'guay-tiew-nam-sai': document.querySelector('[data-guay]')?.dataset.guay,
  'gaeng-jued': document.querySelector('[data-bowl][aria-current]')?.dataset.bowl,
  't22-deluxe': document.querySelector('.blends [aria-current] b')?.textContent||'Deluxe'
}[dishKey] || document.querySelector('[data-preparation][aria-current]')?.dataset.preparation
const key=variation?dishKey+':'+variation:dishKey
if (el('reader')) {
const checks=[...document.querySelectorAll('#list input')]
function save(){try{localStorage.setItem(key,JSON.stringify(checks.map(x=>x.checked)))}catch{}}
try{const saved=JSON.parse(localStorage.getItem(key));if (key === 'spaghetti-alla-chitarra' && saved?.length === 11) saved.splice(3,6)
if (key==='savoyarde' && saved?.length === checks.length-1) saved.splice(checks.findIndex(x=>x.parentElement.textContent.includes('Calvados')),0,false)
// Keep existing ticks on the right ingredients after removing four duck ingredients.
if(key==='peking-duck' && saved?.length===39 && checks.length===35){
  for(const index of [29,26,23,4])saved.splice(index,1)
}
checks.forEach((x,i)=>x.checked=!!saved?.[i])}catch{}
el('list').onchange=save
el('reset').onclick=()=>{checks.forEach(x=>x.checked=false);save()}
const cards=Array.from(document.querySelectorAll('#steps article'))
let i=0,first=0,last=cards.length-1
const service=el('service-time')
if(service){
  const clocks=cards.map(card=>card.querySelector('.time'))
  const times=clocks.map(node=>{
    const [day,clock]=node.textContent.split(' · ')
    const [hour,minute]=clock.split(':').map(Number)
    return {day,minutes:hour*60+minute}
  })
  const sections=Array.from(el('timetable').querySelectorAll('button[data-first]'))
  function retime(){
    const shift=Number(service.value)-1200
    times.forEach(({day,minutes},index)=>{
      const t=minutes+shift
      clocks[index].textContent=day+' · '+String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0')
    })
    sections.forEach(btn=>btn.querySelector('span').textContent=clocks[btn.dataset.first].textContent)
  }
  const storage=key+':service'
  try{const saved=localStorage.getItem(storage)
    if([...service.options].some(opt=>opt.value===saved))service.value=saved
  }catch{}
  retime()
  service.onchange=()=>{retime();try{localStorage.setItem(storage,service.value)}catch{}}
  for(const btn of sections)btn.onclick=()=>{
    first=Number(btn.dataset.first)
    last=Number(btn.dataset.last)
    i=first
    show()
    el('guide').showModal()
  }
}
const stages=[...document.querySelectorAll('#steps [data-stage]')]
if(stages.length){
  const storage=key+':stages'
  try{
    const ticks=JSON.parse(localStorage.getItem(storage))
    // The first course now has separate rolling and plating stages.
    if(key==='peking-duck' && ticks?.length===14 && stages.length===16)ticks.splice(12,0,false,false)
    stages.forEach((box,n)=>box.checked=ticks?.[n]===true)
  }catch{}
  function update(){
    const first=stages.findIndex(box=>!box.checked)
    el('stage-count').textContent=stages.filter(box=>box.checked).length+' of '+stages.length+' done'
    el('resume-stage').style.display=first<0?'none':''
    el('resume-stage').href='#stage-'+(first+1)
    try{localStorage.setItem(storage,JSON.stringify(stages.map(box=>box.checked)))}catch{}
  }
  el('reader').addEventListener('change',event=>{
    const box=event.target
    if(!box.matches('[data-stage]'))return
    stages[box.dataset.stage].checked=box.checked
    update()
  })
  el('clear-stages').onclick=()=>{
    if(!stages.some(box=>box.checked)||!confirm('Clear all cooking stages? Your ingredient ticks will stay.'))return
    stages.forEach(box=>box.checked=false)
    i=first=0;last=cards.length-1
    update()
    show()
  }
  update()
}
function show(){
el('current').innerHTML=cards[i].innerHTML;el('count').textContent='Step '+(i-first+1)+' of '+(last-first+1)
el('bar').max=last-first+1;el('bar').value=i-first+1;el('prev').disabled=i===first
el('next').textContent=i===last?'Finish':'Next step'
el('cook').lastChild.textContent=i?'Resume cooking':'Start cooking'
if(stages.length)el('current').querySelector('[data-stage]').checked=stages[i].checked
el('guide').scrollTop=0
}
el('cook').onclick=()=>{
  first=0;last=cards.length-1
  if(stages.length&&stages.some(box=>box.checked))i=Math.max(0,stages.findIndex(box=>!box.checked))
  show();el('guide').showModal()}
el('close').onclick=()=>el('guide').close()
el('prev').onclick=()=>{if(i>first)i--;show()}
el('next').onclick=()=>{if(++i>last){i=first=0;last=cards.length-1;el('guide').close()}show()}
}
