// A recipe and all of its preparations share a single shelf and skill level.
// Rate the technique and coordination required, independently of resting time.
const levels=['Easy','Intermediate','Advanced']
const dishTypes={
  'Breakfast & brunch':{
    'sunny-side-up':'Easy',
    'scrambled-eggs':'Easy',
    'heirloom-tomato-goats-cheese-frittata':'Easy',
    'rosti':'Intermediate',
    'baked-eggs-in-spiced-dal':'Easy',
    'flamin-hot-cheetos-shakshuka':'Intermediate',
    'jok':'Advanced'
  },
  'Starters & dim sum':{
    'warak-enab-bi-zeit':'Intermediate',
    'yaprak-sarma':'Intermediate',
    'har-gau':'Advanced',
    'xiao-long-bao':'Advanced',
    'siu-mai':'Intermediate'
  },
  'Soups & broths':{
    'gaeng-jued':'Intermediate',
    'khao-tom':'Intermediate',
    'guay-tiew-nam-sai':'Advanced',
    't22-deluxe':'Advanced'
  },
  'Main courses':{
    'savoyarde':'Intermediate',
    'lamb-korma':'Easy',
    'spiced-duck-breast':'Intermediate',
    'warak-enab-bi-lahme':'Intermediate',
    'jasmine-tea-ribs':'Intermediate',
    'peking-duck':'Advanced',
    'char-siu':'Intermediate'
  },
  'Rice, pasta & noodles':{
    'spaghetti-alla-chitarra':'Intermediate',
    'paella-de-carne':'Intermediate',
    'chow-mein':'Intermediate',
    'singapore-noodles':'Intermediate'
  },
  'Sides & sauces':{
    'sugo-di-pomodoro':'Easy'
  },
  'Bread & pastry':{
    'peshwari-naan':'Intermediate',
    'honey-molasses-brown-bread':'Intermediate',
    'croissant-au-beurre':'Advanced'
  },
  'Desserts':{
    'sticky-toffee-pudding':'Easy',
    'chocolate-sesame-dumplings':'Advanced',
    'tarte-aux-framboises':'Advanced'
  },
  'Drinks':{
    'peach-iced-tea':'Easy',
    'hazelnut-hot-chocolate':'Intermediate',
    'white-chocolate-iced-matcha':'Easy',
    'arnold-palmer':'Easy'
  }
}
const classifications=new Map()
for(const [type,recipes] of Object.entries(dishTypes)){
  for(const [key,difficulty] of Object.entries(recipes)){
    if(classifications.has(key)||!Object.hasOwn(dishes,key)||!levels.includes(difficulty))
      throw new Error('Check dish type and difficulty for '+key)
    classifications.set(key,{type,difficulty})
  }
}
for(const key of keys)if(!classifications.has(key))throw new Error('Missing dish type and difficulty for '+key)
const limits=new Map([[15,'Up to 15 minutes'],[30,'Up to 30 minutes'],[60,'Up to 1 hour'],[120,'Up to 2 hours']])
const longOptions=['Over 2 hours','Overnight or longer']
function timeOptions(duration){
  if(/overnight|days?/i.test(duration))return longOptions
  const upper=duration.split("–").pop().replace('½','.5').replace('¼','.25')
  const hours=Number(upper.match(/([\d.]+)\s*(?:hr|hour)/i)?.[1]||0)
  const minutes=hours*60+Number(upper.match(/(\d+)\s*min/i)?.[1]||0)
  if(!minutes)return []
  if(minutes>=1440)return longOptions
  if(minutes>120)return [longOptions[0]]
  return [...limits].filter(([max])=>minutes<=max).map(([,label])=>label)
}
function recipeFilters(chapter,ingredient,expanded){
  const select=(name,label,any,values,selected)=>`
    <label class="filter-field">
      <span class="filter-label">${label}</span>
      <span class="filter-value" aria-hidden="true">${escapeHTML(selected||any)}</span>
      <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5"/></svg>
      <select name="${name}"><option value="">${any}</option>${values.map(v=>`<option${v===selected?' selected':''}>${escapeHTML(v)}</option>`).join('')}</select>
    </label>`
  return `<div class="recipe-tools">
    <details id="recipe-filters"${expanded?' open':''}>
      <summary>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 7h4m5 0h11M2 17h11m5 0h4"/><circle cx="8.5" cy="7" r="2.5"/><circle cx="15.5" cy="17" r="2.5"/></svg>
        <span>Filter recipes<span id="filter-count"></span></span>
        <svg class="disclosure" viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5"/></svg>
      </summary>
      <form id="filters" aria-label="Recipe filters" data-scope="${escapeHTML(chapter?'':ingredient||'')}">
        ${select('chapter','Collection','All collections',chapters.map(c=>c.name),chapter?.name)}
        ${select('type','Dish type','All types',Object.keys(dishTypes))}
        ${select('difficulty','Difficulty','Any level',levels)}
        ${select('time','Total time','Any duration',[...limits.values(),...longOptions])}
      </form>
    </details>
    <label class="only-faves">
      <input form="filters" type="checkbox" name="favourite" aria-label="Aneirin’s favourites">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 3.1 6.5 7.2 1-5.2 5 1.2 7.1-6.3-3.4-6.3 3.4 1.2-7.1-5.2-5 7.2-1z"/></svg>
      <span><span class="fave-owner">Aneirin’s </span>favourites</span>
    </label>
    <div id="filter-status" hidden><span role="status"></span><button type="button">Clear all</button></div>
  </div>`
}
