function includesCremeFraiche(ingredientGroups) {
  return ingredientGroups.some(([, ...items]) => items.some(item =>
    /\bcreme[\s-]+fraiche\b/i.test(item.normalize('NFD').replace(/\p{M}/gu, ''))
  ))
}
function recipePage(key) {
const entry=dishes[key]
const {groups,recipe}=entry
const detailed=!!entry.phases
let list=entry.controls||''
const partner = {'xiao-long-bao':'siu-mai','siu-mai':'har-gau','peking-duck':'chow-mein','chow-mein':'peking-duck','har-gau':'jasmine-tea-ribs','jasmine-tea-ribs':'chocolate-sesame-dumplings','lamb-korma':'peshwari-naan','peshwari-naan':'lamb-korma','khao-tom':'white-chocolate-iced-matcha','t22-deluxe':'peach-iced-tea','flamin-hot-cheetos-shakshuka':'arnold-palmer','arnold-palmer':'honey-molasses-brown-bread','honey-molasses-brown-bread':'arnold-palmer','spaghetti-alla-chitarra':'sugo-di-pomodoro','sugo-di-pomodoro':'spaghetti-alla-chitarra'}[key]
for (const [index,[title,...items]] of groups.entries()) {
  const heading = !detailed ? title : '<small>'+String(index+1).padStart(2,'0')+'</small>'+title
  const rows = items.map(item => {
    const [amount, name] = item.split('|')
    const content = !detailed ? item : '<b>'+amount+'</b><span>'+name+'</span>'
    return '<label><input type="checkbox"><span>'+content+'</span></label>'
  })
  list+='<h3>'+heading+'</h3>'+rows.join('')
}
const preparations=entry.versions?'<div class="preparations" role="navigation" aria-label="Choose a preparation">'+entry.versions.map(v=>
  '<a href="'+escapeHTML(v.url)+'" data-preparation="'+v.style+'"'+(v.style===entry.style?' aria-current="page"':'')+'><b>'+v.variant+'</b><span>'+v.detail+'</span></a>'
).join('')+'</div>':''
const track=key==='savoyarde'||entry.track
const schedule=entry.timetable?duckTimetable(entry):''
const cards=recipe.map(([t,title,p,note],i)=>{
  if(track)title='<label class="stage"><input type="checkbox" data-stage="'+i+'"><span>'+title+'</span></label>'
  const body = !detailed ? '<p>'+p+'</p>' : '<ul>'+p.map(line=>'<li>'+line+'</li>').join('')+'</ul>'
  return '<div class="time">'+t+(entry?.clockTimes?'':' elapsed')+'</div><h3>'+title+'</h3>'+body+(note?'<aside>'+note+'</aside>':'')
})
const tracker=track?'<div class="stage-tools"><output id="stage-count">0 of '+recipe.length+' done</output><a id="resume-stage" href="#stage-1">First unticked ↓</a><button id="clear-stages">Clear stages</button></div>':''
const steps=schedule+tracker+cards.map((card,index)=>{
  const phase = detailed && (entry?.phases ?? phases)[recipe[index][0]]
  return (phase ? '<h4>'+phase+'</h4>' : '')+(track?'<article id="stage-'+(index+1)+'">':'<article>')+card+'</article>'
}).join('')

return template(templates.reader,{
  ...entry, preparations, scheduleLink:schedule?'<a class="schedule-link" href="#method">Plan both days</a>':'', category:(entry.category??'Breakfast & brunch')+' · '+classifications.get(key).difficulty, list, steps,
  image:imageFor(key), serves:entry.yieldLabel??('Serves '+(entry.serves??1)),
  credit:entry.source?'<a class="credit" href="'+escapeHTML(entry.source)+'">'+entry.credit+'</a>':'',
  approval:includesCremeFraiche(groups)?templates.approval:'',
  favourite:entry.favourite?templates.favourite:'',
  pair:partner?'<a class="pairing" href="?recipe='+partner+'">Pair with '+dishes[partner].title+' →</a>':''
})+'<script src="/cooking.js"></script>'
}

function duckTimetable(entry) {
  const times=Array.from({length:43},(_,n)=>{
    const mins=720+15*n
    return '<option value="'+mins+'"'+(mins===1200?' selected':'')+'>'+Math.floor(mins/60)+':'+String(mins%60).padStart(2,'0')+'</option>'
  }).join('')
  const starts=entry.recipe.flatMap(([time],i)=>entry.phases[time]?[i]:[])
  const groups=starts.map((first,i)=>{
    const time=entry.recipe[first][0]
    const last=(starts[i+1]??entry.recipe.length)-1
    return '<button type="button" data-first="'+first+'" data-last="'+last+'"><span>'+time+'</span><b>'+entry.phases[time]+'</b></button>'
  }).join('')
  return '<section id="timetable" aria-label="Two-day cooking schedule"><label for="service-time">First pancakes at <select id="service-time">'+times+'</select></label><p>Open a section to cook it on its own. Tick off each stage to save your place on this device.</p>'+groups+'</section>'
}
