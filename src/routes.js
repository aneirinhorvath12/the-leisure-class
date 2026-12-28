const imageFor = key => dishes[key].image || (key==='savoyarde'?'supper':key)+'.webp'
const escapeHTML = value => String(value).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const template = (markup,fields) => markup.replace(/{{(\w+)}}/g,(_,key)=>fields[key]??'')
const origin='https://aneirins-recipe-book.aneirin12.chatgpt.site/'
function page(content,title,description,image,route='',detailed=false,status=200) {
  const name=escapeHTML(title ? title+' · The Leisure Class' : 'The Leisure Class')
  const desc=escapeHTML(description)
  const canonical=escapeHTML(origin+route)
  const metadata=`<title>${name}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${canonical}">
<meta property="og:site_name" content="The Leisure Class">
<meta property="og:type" content="${detailed?'article':'website'}">
<meta property="og:title" content="${name}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${origin}${image}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${name}">
<meta name="twitter:description" content="${desc}">
<meta name="twitter:image" content="${origin}${image}">`
  return new Response(template(templates.page,{metadata,content,bodyClass:detailed?' class="supper"':''}),
    {status,headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-cache'}})
}
function missing(){
  return page('<main><h1>Page not found</h1><a href="?browse=all">All recipes</a></main>','Page not found','Browse the recipe book.','orangery.webp','',false,404)
}
function render(){
  const key=params.get('recipe')
  if(key!==null){
    if(!Object.hasOwn(dishes,key)) return missing()
    const dish=dishes[key]
    return page(recipePage(key),dish.title,dish.intro,imageFor(key),dish.url||'?recipe='+key,!!dish.phases)
  }
  const view=params.get('browse')
  const chapter=chapters.find(c=>c.art===params.get('collection'))
  const ingredient=Object.values(pantry).flat().find(n=>n===params.get('ingredient'))
  let title='', description='Aneirin Horvath’s personal recipe book. Browse the collections, explore by ingredient or consult the house rules.',image='la-vie-en-rose.webp',route='',body,tab=0
  if(chapter || ingredient){
    const items=chapter?chapter.items:keys.filter(k=>index[k].includes(ingredient))
    if(!items.length)return missing()
    title=chapter?chapter.name:ingredient
    route=chapter?'?collection='+chapter.art:'?ingredient='+encodeURIComponent(ingredient)
    image=chapter?chapter.art+'.webp':forIngredient(items[0],ingredient).image||imageFor(items[0])
    description=items.slice(0,3).map(k=>(chapter?dishes[k]:forIngredient(k,ingredient)).title).join(' · ')
    tab=chapter?0:1
    body=results(title,items,chapter?'<a href="./">← All collections</a>':'<a href="?browse=ingredients">← All ingredients</a>',chapter?.intro,chapter?'':ingredient)
  }else if(params.has('collection')||params.has('ingredient'))return missing()
  else if(view){
    const views={
      perfumes:[5,'Perfumes',perfumeReviews,'Aneirin Horvath reviews sixteen perfumes, from Celine Parade to Zara Seoul, now known as L’Air de Panache.','perfume-parade.webp'],
      ingredients:[1,'Ingredients',ingredientList,'Find recipes by ingredient in Aneirin’s kitchen.','italian.webp'],
      all:[2,'All recipes',()=>results('All recipes',keys),'Browse every recipe in The Leisure Class.','orangery.webp'],
      rules:[3,'The Rules',()=>houseRules,'A note from Aneirin on the house rules, personal favourites and the limits of culinary discretion.','contraband.webp'],
      endorsements:[4,'Endorsements',()=>endorsements,'Things I recommend with a frequency that has become inconvenient for my friends.','arabian-nights.webp']
    }
    if(!Object.hasOwn(views,view))return missing()
    const current=views[view]
    tab=current[0];title=current[1];body=current[2]();description=current[3];image=current[4];route='?browse='+view
  }else body=collections()
  let n=0
  const layout=view==='perfumes' && tab===5 ? templates.catalogue.replaceAll('Search recipes or ingredients','Search perfumes or notes') : templates.catalogue
  const nav=layout.replace(/<a href=/g,()=>n++===tab?'<a aria-current="page" href=':'<a href=')
  const filters=route && tab<=2 ? recipeFilters(chapter,ingredient,tab===2) : ''
  const credit=route?'The Leisure Class':'<p class="dedication">For Elizabeth, who was expected to know <a href="?browse=rules">the rules</a> before I’d made them up.</p>'
  return page(template(nav,{credit,filters,results:body,hidden:route?' hidden':''})+'<script src="/search.js"></script>',title,description,image,route)
}
function searchIndex(){
  return keys.flatMap(k=>versionsFor(k).map((dish,i)=>[
    normal([dish.title,dish.aliases,dish.credit,dish.category,classifications.get(k).difficulty,...ingredientLists[k][i],...dish.groups.flat(),chapters.find(c=>c.items.includes(k))?.name].join(' ')),
    row(k,true,dish),k,normal(dish.title),{
      chapter:chapters.filter(c=>c.items.includes(k)).map(c=>c.name),
      ...classifications.get(k),
      ingredient:ingredientLists[k][i],time:timeOptions(dish.duration),favourite:!!dish.favourite
    }
  ]))
}
