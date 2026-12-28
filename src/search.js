const search=document.querySelector('form input')
const target=document.getElementById('results')
const note=document.getElementById('author-note')
const filters=document.getElementById('filters')
const panel=document.getElementById('recipe-filters')
const controls=filters?[...filters.elements]:[]
const ingredientScope=filters?.dataset.scope
const statusBar=document.getElementById('filter-status')
const initialURL=new URL(location.href)
function readFilters(){
  if(filters){
    const params=new URLSearchParams(location.search)
    if(params.get('f_chapter')==='The Raj')params.set('f_chapter','Midnight in Jaipur')
    for(const field of controls){
      const value=params.get('f_'+field.name)
      if(value===null)continue
      if(field.type==='checkbox')field.checked=value==='1'
      else if([...field.options].some(o=>o.value===value))field.value=value
    }
    if(params.has('q'))search.value=params.get('q')
  }
}
function saveFilters(){
  const url=new URL(initialURL)
  url.searchParams.delete('f_ingredient')
  for(const field of controls){
    const name='f_'+field.name
    const value=field.type==='checkbox'?(field.checked?'1':''):field.value
    const base=field.type==='checkbox'?'':[...field.options].find(o=>o.defaultSelected)?.value||''
    if(value===base)url.searchParams.delete(name)
    else url.searchParams.set(name,value)
  }
  if(search.value)url.searchParams.set('q',search.value)
  else url.searchParams.delete('q')
  if(url.href!==location.href)history.replaceState(history.state,'',url)
}
const original=target.innerHTML
const hideNote=note.hidden
const homepage=!!target.querySelector('.covers')
if(homepage && initialURL.searchParams.has('q'))search.value=initialURL.searchParams.get('q')
function draw(){
  const q=normal(search.value.trim())
  const perfumeCount=document.getElementById('scent-count')
  if(perfumeCount){
    const bottles=target.querySelectorAll('article')
    let count=0
    for(const bottle of bottles){
      const family=bottle.closest('.scent-family').querySelector('h3').textContent
      const line=normal(family+' '+[...bottle.querySelectorAll('span,h4,.scent-notes')].map(el=>el.textContent).join(' ')).replace(/’/g,"'")
      const review=normal(bottle.querySelector('article > p:not(.scent-notes)')?.textContent || '').split(/[^a-z0-9]+/)
      bottle.hidden=!q.replace(/’/g,"'").split(/\s+/).every(word=>line.includes(word)||review.includes(word))
      if(!bottle.hidden)count++
    }
    for(const group of target.querySelectorAll('.scent-family')){
      group.hidden=!group.querySelector('article:not([hidden])')
      target.querySelector('.family-links a[href="#'+group.id+'"]').hidden=group.hidden
    }
    perfumeCount.textContent=q?(count?count+(count===1?' result':' results'):'No matches found.'):''
    return
  }
  if(filters){
    for(const field of controls){
      if(field.type==='checkbox')continue
      const label=field.closest('label')
      label.querySelector('.filter-value').textContent=field.selectedOptions[0].textContent
      label.classList.toggle('selected',!!field.value)
    }
    const active=controls.filter(f=>f.type==='checkbox'?f.checked:f.value)
    const scoped=controls.every(f=>f.type==='checkbox'?!f.checked:f.value===([...f.options].find(o=>o.defaultSelected)?.value||''))
    const words=q.split(/\s+/)
    const seen=new Set()
    const matches=entries.filter(([line,,key,,info])=>{
      if(seen.has(key)||ingredientScope&&!info.ingredient.includes(ingredientScope))return false
      if(!active.every(f=>{
        const value=info[f.name]
        if(f.type==='checkbox')return value
        return Array.isArray(value)?value.includes(f.value):value===f.value
      })||!words.every(w=>line.includes(w)))return false
      seen.add(key)
      return true
    })
    if(q)matches.sort((a,b)=>Number(b[3].includes(q))-Number(a[3].includes(q)))
    const count=matches.length
    const show=Boolean(q||active.length||!scoped)
    note.hidden=Boolean(hideNote||show)
    document.getElementById('filter-count').textContent=active.length?' ('+active.length+')':''
    statusBar.hidden=!show
    statusBar.querySelector('span').textContent=count+' '+(count===1?'recipe':'recipes')
    statusBar.querySelector('button').hidden=!q&&!active.length
    if(!q&&scoped)target.innerHTML=original
    else {
      const heading=ingredientScope?'<a href="?browse=ingredients">← All ingredients</a><h2></h2>':'<h2>'+(q?'Search results':active.length?'Matching recipes':'All recipes')+'</h2>'
      target.innerHTML='<section class="found">'+heading+(count?matches.map(m=>m[1]).join(''):'<p>No recipes match. Try removing a filter or changing your search.</p>')+'</section>'
      if(ingredientScope)target.querySelector('h2').textContent=ingredientScope
    }
    saveFilters()
    return
  }
  if(homepage)saveFilters()
  note.hidden=Boolean(q||hideNote)
  if(!q){target.innerHTML=original;return}
  const words=q.split(/\s+/)
  const seen=new Set()
  const matches=entries.filter(([line,,key])=>{
    if(seen.has(key)||!words.every(w=>line.includes(w)))return false
    seen.add(key)
    return true
  }).sort((a,b)=>Number(b[3].includes(q))-Number(a[3].includes(q))).map(([,html])=>html)
  target.innerHTML='<section class="found"><button id="clearSearch">Clear search ×</button><h2>Search results</h2>'+(matches.join('')||'<p>No recipes found. Try eggs, potatoes or butter.</p>')+'</section>'
  document.getElementById('clearSearch').onclick=()=>{search.value='';draw();search.focus()}
}
search.oninput=draw
search.form.onsubmit=e=>{e.preventDefault();draw()}
if(filters){
  for(const field of controls)field.onchange=draw
  filters.onsubmit=e=>{e.preventDefault();draw()}
  statusBar.querySelector('button').onclick=()=>{
    search.value=''
    for(const f of controls)if(f.type==='checkbox')f.checked=false;else f.value=''
    draw()
    panel.querySelector('summary').focus({preventScroll:true})
  }
  readFilters()
  if(controls.some(f=>initialURL.searchParams.has('f_'+f.name)))panel.open=true
  draw()
}
window.addEventListener('pageshow',e=>{if(e.persisted||search.value)draw()})
