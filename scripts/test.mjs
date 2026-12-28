import assert from 'node:assert/strict'
import {existsSync} from 'node:fs'
import worker from '../dist/server/index.js'
const base='https://aneirins-recipe-book.aneirin12.chatgpt.site/'
const urls=new Set([''])
const recipes=new Set()
for(const path of urls){
  const result=await worker.fetch(new Request(base+path))
  assert.equal(result.status,200,path)
  const html=await result.text()
  assert(!/undefined|{{\w+}}/.test(html),path)
  assert.equal(html.match(/<h1>/g)?.length,1,path)
  const image=html.match(/property="og:image" content="[^"]+\/([^"/]+)"/)[1]
  assert(existsSync('dist/client/'+image),image)
  for(const [,link] of html.matchAll(/href="(\?[^"#]+)/g))urls.add(link.replaceAll('&amp;','&'))
  for(const [,asset] of html.matchAll(/(?:src|href)="\/?([\w.-]+\.(?:webp|css|js))"/g))assert(existsSync('dist/client/'+asset),asset)
  const key=new URL(base+path).searchParams.get('recipe')
  const intro=html.match(/<p class="chapter-intro">([^<]+)<\/p>/)
  assert.equal(!!intro,path.startsWith('?collection='),path)
  if(intro)assert(html.indexOf(intro[0])<html.indexOf('class="dishlink"'),path)
  if(key){
    recipes.add(key)
    assert.equal(html.match(/data-stage=/g)?.length||0,key==='savoyarde'?21:key==='peking-duck'?16:key==='paella-de-carne'?12:0)
    assert(html.includes('src="'+image+'"'),path)
    assert(html.includes('<article')&&html.includes('<input type="checkbox">'),path)
    assert.equal(html.includes('Cumberland'),key==='savoyarde',path)
    assert.equal(html.includes('id="approval"'),/crème fraîche/i.test(html.split('id="list"')[1].split('id="reset"')[0]),path)
    const canonical='?recipe='+key+(['siu-mai','chow-mein'].includes(key)&&path.includes('&style=')?'&amp;style='+new URL(base+path).searchParams.get('style'):'')
    assert(html.includes('href="'+base+canonical+'"'),path)
  }else assert(!html.includes('id="reader"'),path)
}
assert.equal((await worker.fetch(new Request(base+'?recipe=missing'))).status,404)
console.log(urls.size,'pages checked including',recipes.size,'recipes')
const ramen=async(style='')=>(await worker.fetch(new Request(base+'?recipe=t22-deluxe'+style))).text()
for(const [style,broth,halves,duck,spare] of [['inspired',400,1,false,2800],['deluxe',450,3,true,2700],['extras',550,4,true,2500]]){
  const html=await ramen('&style='+style)
  const steps=html.split('id="steps">')[1]
  assert(steps.includes(broth+' ml steaming broth'))
  assert(steps.includes(halves+' soy egg half')||steps.includes(halves+' soy egg halves'))
  assert(steps.includes(spare+' ml'))
  assert.equal(steps.includes('Double-fry'),duck)
  assert.equal(html.includes('boneless skin-on duck breast'),duck)
  assert(steps.includes('recipe=peach-iced-tea'))
  assert(!html.includes('>010<'))
}
assert.equal(await ramen(),await ramen('&style=deluxe'))
const bangkokPage=async query=>(await worker.fetch(new Request(base+query))).text()
const chapter=await bangkokPage('?collection=bangkok')
const cover=(await bangkokPage('')).split('class="cover bangkok"')[1].split('</section>')[0]
assert(cover.includes('4 recipes'))
assert.equal(cover.match(/class="dishlink"/g).length,3)
const soups=['gaeng-jued','guay-tiew-nam-sai','khao-tom','jok']
for(const soup of soups){
  assert(chapter.includes('recipe='+soup+'"'))
  const html=await bangkokPage('?recipe='+soup)
  for(const other of soups)assert(html.includes('recipe='+other+'#ingredients'))
  assert(html.includes(soup+'#ingredients" aria-current="true"'))
  assert.equal(html.includes('Make the clear chicken stock'),false)
  assert(html.match(/<article>/g).length>=6)
  assert((await bangkokPage(soup==='guay-tiew-nam-sai'?'?ingredient=Pork%20broth':'?ingredient=Chicken%20stock')).includes('recipe='+soup+'"'))
}
const gaeng=style=>bangkokPage('?recipe=gaeng-jued'+(style?'&style='+style:''))
for(const [style,ml,ball,noodle,tofu,pork,garlic] of [['breakfast',800,12,20,100,100,1],['house',1000,24,40,200,200,2],['midnight',1200,30,70,200,250,4]]){
  const h=await gaeng(style)
  assert(h.includes('data-bowl="'+style+'" aria-current="true"'))
  const list=h.split('id="list">')[1].split('id="reset"')[0]
  for(const [amount,label] of [[ml+' ml','prepared chicken stock'],[noodle+' g','dried mung bean'],[tofu+' g','egg tofu'],[pork+' g','finely minced pork'],[garlic+' tsp','golden garlic oil'],[garlic+' tsp','crispy garlic']]){
    assert(list.includes('<b>'+amount+'</b><span>'+label),style+' '+label)
  }
  const steps=h.split('id="steps">')[1]
  assert(steps.includes(ball+' miniature meatballs'))
  assert(steps.includes(ball/2+' meatballs and '+tofu/2+' g egg tofu per person'))
  assert(steps.includes(ml+' ml strained broth'))
}
assert.equal(await gaeng(),await gaeng('house'))
assert.equal(await gaeng('missing'),await gaeng('house'))
const guay=opts=>bangkokPage('?recipe=guay-tiew-nam-sai'+opts)
assert.equal(await guay(''),await guay('&pork=both&noodle=sen-lek&bowl=house'))
for(const pork of ['both','velvet','balls']){
  for(const [noodle,factor] of Object.entries({'sen-lek':1,'sen-mee':1,'sen-yai':2,'ba-mee':1.6,'gao-lao':0})){
    for(const [bowl,ml,dry] of [['light',400,50],['house',500,75],['extra',650,100]]){
      const html=await guay('&pork='+pork+'&noodle='+noodle+'&bowl='+bowl)
      const steps=html.split('id="steps">')[1]
      const list=html.split('id="list">')[1].split('id="reset"')[0]
      assert(list.includes('data-guay="'+[pork,noodle,bowl].join('-')+'"'))
      assert.equal(list.includes('boneless pork tenderloin'),pork!=='balls')
      assert.equal(list.includes('lean boneless pork loin'),pork!=='velvet')
      assert.equal(steps.includes('Water-velvet'),pork!=='balls')
      assert.equal(steps.includes('Poach the meatballs'),pork!=='velvet')
      assert.equal(steps.includes('Cook the '+({'sen-lek':'Sen Lek','sen-mee':'Sen Mee','sen-yai':'Sen Yai','ba-mee':'Ba Mee','gao-lao':'Gao Lao'})[noodle]),!!factor)
      if(factor)assert(list.includes('<b>'+Math.round(dry*factor)*2+' g</b><span>'+(factor===1?'dried':'fresh')))
      else assert(!steps.includes('noodles'))
      assert(steps.includes(ml+' ml steaming broth'))
      const links=[...list.matchAll(/href="([^"]+)#pick-(\w+)"/g)]
      assert.equal(links.length,11)
      for(const [,url,changed] of links){
        const target=new URL(url,base)
        for(const [k,v] of Object.entries({pork,noodle,bowl}))if(changed!==k)assert.equal(target.searchParams.get(k),v)
      }
    }
  }
}
console.log('All 45 Guay Tiew combinations passed')
const khao=opts=>bangkokPage('?recipe=khao-tom'+opts)
assert.equal(await khao(''),await khao('&size=mandarin&egg=poached'))
assert.equal(await khao('&size=unknown&egg=constructor'),await khao(''))
const eggMethods={none:'Keep the broth clear',poached:'Poach the eggs separately',jammy:'Cook the six-and-a-half-minute eggs',ribbons:'Make the egg ribbons',onsen:'Start the onsen eggs'}
for(const [size,ml,rice,pork,ginger,oil] of [['continental',700,80,130,10,1],['mandarin',1000,120,200,20,2],['late',1200,170,300,24,4]]){
  for(const [egg,method] of Object.entries(eggMethods)){
    const html=await khao('&size='+size+'&egg='+egg)
    const list=html.split('id="list">')[1].split('id="reset"')[0]
    const steps=html.split('id="steps">')[1]
    assert(list.includes('data-breakfast="'+size+'-'+egg+'"'))
    assert.equal(list.includes('British Lion eggs'),egg!=='none')
    assert.equal(list.includes('beaten egg white'),egg!=='none')
    for(const [amount,label] of [[ml+' ml','prepared chicken stock'],[rice+' g','Thai Hom Mali'],[pork+' g','minced pork'],[ginger+' g','young ginger'],[oil+' tsp','prepared garlic oil'],[oil+' tsp','prepared crispy garlic']]){
      assert(list.includes('<b>'+amount+'</b><span>'+label),size+' '+label)
    }
    assert(steps.includes(method))
    assert.equal(Object.values(eggMethods).filter(m=>steps.includes(m)).length,1)
    assert(steps.includes(ml+' ml breakfast broth')&&steps.includes(rice+' g jasmine rice')&&steps.includes(pork+' g pork'))
    const links=[...list.matchAll(/href="([^"]+)#breakfast-(\w+)"/g)]
    assert.equal(links.length,8)
    for(const [,url,changed] of links){
      const other=changed==='egg'?'size':'egg'
      assert.equal(new URL(url,base).searchParams.get(other),other==='size'?size:egg)
    }
  }
}
console.log('All 15 Khao Tom Moo combinations passed')
for(const [texture,base] of [['bangkok',900],['hotel',750],['light',1100]]){
  for(const [size,balls] of [['purist',8],['house',12],['suite',16]]){
    for(const egg of ['none','poached','onsen','jammy','ribbons']){
      const page=await bangkokPage('?recipe=jok&texture='+texture+'&size='+size+'&egg='+egg)
      const actual=size==='purist'?'none':egg
      assert(page.includes('data-jok="'+texture+'-'+size+'-'+actual+'"'))
      assert(page.includes(base+' ml stock and 200 ml water'))
      assert(page.includes(2*balls+' little balls'))
      assert.equal(page.includes('beaten egg white'),actual!=='none')
      assert.equal(page.includes('Fry the pa thong ko'),size!=='purist')
      assert.equal(page.includes('The onsen eggs'),actual==='onsen')
    }
  }
}
console.log('All 45 Jok Moo requests passed')
const imperialPage=async query=>(await worker.fetch(new Request(base+query))).text()
const imperialChapter=await imperialPage('?collection=emperors-table')
const imperialDishes=[
  ['har-gau','har-gau','Prawns',7],
  ['jasmine-tea-ribs','jasmine-tea-ribs','Pork spare ribs',8],
  ['chocolate-sesame-dumplings','chocolate-dumpling','Black sesame paste',10]
]
assert.equal(imperialChapter.match(/class="dishlink"/g).length,9)
const potatoes=await imperialPage('?ingredient=Potatoes')
for(const [slug,source,ingredient,count] of imperialDishes){
  const link='?recipe='+slug+'"'
  const html=await imperialPage('?recipe='+slug)
  assert(imperialChapter.includes(link))
  assert(html.includes('href="https://www.greatbritishchefs.com/recipes/'+source+'-recipe"'))
  assert.equal(html.match(/<article>/g).length,count)
  assert((await imperialPage('?ingredient='+encodeURIComponent(ingredient))).includes(link))
  assert(!potatoes.includes(link))
  assert(!html.includes('id="favourite"'))
}
const newRecipes=['xiao-long-bao','peking-duck','siu-mai','chow-mein','singapore-noodles','char-siu']
assert.deepEqual([...imperialChapter.matchAll(/class="dishlink" href="\?recipe=([^"]+)"/g)].map(m=>m[1]),[...imperialDishes.map(([key])=>key),...newRecipes])
for(const key of newRecipes){
  const html=await imperialPage('?recipe='+key)
  assert(!html.includes('id="favourite"'))
  assert(html.includes('class="credit"'))
  assert(html.match(/<article[ >]/g).length>=6)
  assert(html.includes('class="photo"')&&html.includes('id="guide"'))
}
for(const [slug,defaultStyle,choices] of [
  ['siu-mai','classic',[['classic','120 g','raw king prawns','minced pork shoulder'],['imperial','220 g','raw king prawns','raw scallop meat'],['truffle','2 tsp','black truffle paste','minced Ibérico pork']]],
  ['chow-mein','house',[['house','1 tbsp','premium light soy sauce','shimeji mushrooms'],['chicken','220 g','chicken breast','bicarbonate of soda'],['mayfair','1½ tsp','premium light soy sauce','Merlot']]]
]){
  const page=style=>imperialPage('?recipe='+slug+(style?'&style='+style:''))
  assert.equal(await page('constructor'),await page())
  assert.equal(await page(defaultStyle),await page())
  for(const [style,qty,name,other] of choices){
    const html=await page(style)
    const ingredients=html.split('id="list">')[1].split('id="reset"')[0]
    assert(ingredients.includes('<b>'+qty+'</b><span>'+name),style)
    assert(ingredients.includes(other),style)
    assert.equal(html.match(/data-preparation=/g).length,3)
    assert(html.includes('data-preparation="'+style+'" aria-current="page"'))
    assert(html.includes('src="'+slug+(style===defaultStyle?'':'-'+style)+'.webp"'))
    assert.equal(ingredients.includes('beef fillet'),style==='mayfair')
    assert.equal(ingredients.includes('chicken breast'),style==='chicken')
    assert.equal(ingredients.includes('scallop meat'),style==='imperial')
    assert.equal(ingredients.includes('black truffle'),style==='truffle')
    if(style==='imperial')assert(!ingredients.includes('pork'))
  }
}
for(const [ingredient,route] of [['Scallops','siu-mai&amp;style=imperial'],['Black truffle','siu-mai&amp;style=truffle'],['Merlot','chow-mein&amp;style=mayfair'],['Chicken breast','chow-mein&amp;style=chicken'],['Pork skin','xiao-long-bao'],['Whole duck','peking-duck'],['Char siu','singapore-noodles'],['Pork collar','char-siu']]){
  assert((await imperialPage('?ingredient='+encodeURIComponent(ingredient))).includes('href="?recipe='+route+'"'),ingredient)
}
const peking=await imperialPage('?recipe=peking-duck')
assert(!/spring onion|scallion|caviar|Bring the covered basket|Fan the slices/i.test(peking))
assert.equal((peking.match(/<input type="checkbox">/g)||[]).length,35)
assert(peking.includes('four finished pancakes on each plate') && peking.includes('seam-side down'))
assert(peking.includes('Spoon the ginger-glazed duck over the rice'))
assert(peking.includes('data-first="10" data-last="13"') && peking.includes('data-first="14" data-last="15"'))
assert(!(await imperialPage('?ingredient=Spring%20onions')).includes('?recipe=peking-duck'))
assert((await imperialPage('?ingredient=Cucumbers')).includes('?recipe=peking-duck'))
assert(peking.includes('id="service-time"')&&peking.includes('data-first="3" data-last="5"'))
assert.deepEqual([...peking.matchAll(/data-first="(\d+)" data-last="(\d+)"/g)].flatMap(([,a,b])=>Array.from({length:b-a+1},(_,i)=>Number(a)+i)),Array.from({length:16},(_,i)=>i))
assert((await imperialPage('?recipe=singapore-noodles')).includes('href="?recipe=char-siu"'))
assert((await imperialPage('?recipe=char-siu')).includes('href="?recipe=singapore-noodles"'))
console.log('All nine Emperor’s Table dishes, their preparations and the two-day schedule passed')
const {cookbook}=await import('../dist/server/index.js')
const dishIndex=cookbook(new URL(base)).searchIndex()
const matchingRecipeKeys=words=>[...new Set(dishIndex.filter(([line])=>words.every(w=>line.includes(w))).map(([,html,k])=>k))]
assert.deepEqual(matchingRecipeKeys(['siu','mai']),['siu-mai'])
assert.deepEqual(matchingRecipeKeys(['chow','mein']),['chow-mein'])
assert.deepEqual(matchingRecipeKeys(['xiaolongbao']),['xiao-long-bao'])

const homePage=async query=>(await worker.fetch(new Request(base+query))).text()
const homeCover=(await homePage('')).split('class="cover comforts"')[1].split('</section>')[0]
assert(homeCover.includes('3 recipes') && homeCover.includes('href="?recipe=paella-de-carne"'))
for(const section of ['?collection=comforts','?browse=rules','?browse=all',...['Bomba rice','Green beans','Chicken thighs','Pork collar','Saffron','Tomatoes','Smoked paprika'].map(i=>'?ingredient='+encodeURIComponent(i))]){
  assert((await homePage(section)).includes('href="?recipe=paella-de-carne"'),section)
}
const meatRice=await homePage('?recipe=paella-de-carne')
assert.equal((meatRice.match(/<input type="checkbox">/g)||[]).length,13)
assert(meatRice.includes('Serves 4') && meatRice.includes('55 min') && meatRice.includes('crisp side up'))
assert(!meatRice.includes('id="favourite"'))
console.log('Paella de carne passed Home Comforts, pantry and guided recipe checks')

const filteredKeys = filters => [...new Set(dishIndex.filter(([,,,,info])=>
  Object.entries(filters).every(([field,value])=>Array.isArray(info[field])?info[field].includes(value):info[field]===value)
).map(([, ,key])=>key))]
const catalogue=await homePage('?browse=all')
const optionsFor=name=>[...catalogue.split('<select name="'+name+'">')[1].split('</select>')[0].matchAll(/<option>(.*?)<\/option>/g)].map(m=>m[1].replaceAll('&amp;','&'))
const types=optionsFor('type')
const difficultyLevels=optionsFor('difficulty')
assert.deepEqual(difficultyLevels,['Easy','Intermediate','Advanced'])
const recipeLabels=new Map()
for(const [,row,key,,info] of dishIndex){
  for(const field of ['chapter','time'])assert(info[field].length,key+' needs '+field)
  assert(types.includes(info.type),key+' needs exactly one dish type')
  assert(difficultyLevels.includes(info.difficulty),key+' needs one difficulty')
  const labels=[info.type,info.difficulty]
  if(recipeLabels.has(key))assert.deepEqual(labels,recipeLabels.get(key),key+' preparations must agree')
  recipeLabels.set(key,labels)
  assert(row.includes('class="difficulty">'+info.difficulty+'</span>'))
}
for(const [field,options] of [['type',types],['difficulty',difficultyLevels]]){
  const assigned=options.flatMap(value=>filteredKeys({[field]:value}))
  assert.deepEqual(assigned.sort(),[...recipes].sort(),field+' must include each recipe exactly once')
}
assert.deepEqual(filteredKeys({type:'Breakfast & brunch',difficulty:'Easy',time:'Up to 15 minutes'}).sort(),['scrambled-eggs','sunny-side-up'])
assert.deepEqual(filteredKeys({difficulty:'Advanced',type:'Bread & pastry'}),['croissant-au-beurre'])
assert.deepEqual(filteredKeys({difficulty:'Easy',ingredient:'Tomatoes'}).sort(),['heirloom-tomato-goats-cheese-frittata','sugo-di-pomodoro'])
assert.deepEqual(filteredKeys({favourite:true,time:'Up to 30 minutes'}),['scrambled-eggs'])
assert.deepEqual(filteredKeys({chapter:'The Emperor’s Table',ingredient:'Merlot',time:'Up to 30 minutes'}),[])
assert.deepEqual(filteredKeys({type:'Drinks',time:'Up to 15 minutes'}),['white-chocolate-iced-matcha'])
assert(filteredKeys({time:'Overnight or longer'}).includes('peking-duck'))
assert(!filteredKeys({time:'Up to 2 hours'}).includes('peshwari-naan'))
for(const path of ['', 'index.html', '?q=frittata']){
  const home=await homePage(path)
  assert(!home.includes('id="recipe-filters"') && !home.includes('id="filters"'),path)
  assert(home.includes('type="search"') && home.includes('class="covers"'),path)
}
for(const path of ['?browse=all','?collection=essentials','?browse=ingredients','?ingredient=Tomatoes']){
  const html=await homePage(path)
  assert(html.includes('id="recipe-filters"'),path)
  assert.deepEqual([...html.matchAll(/<select name="([^"]+)"/g)].map(m=>m[1]),['chapter','type','difficulty','time'])
  assert(!html.includes('f_ingredient')&&!html.includes('Any ingredient'))
}
assert((await homePage('?ingredient=Tomatoes')).includes('data-scope="Tomatoes"'))
assert((await homePage('?browse=all')).includes('id="recipe-filters" open'))
assert(!(await homePage('?browse=perfumes')).includes('id="recipe-filters"'))
console.log('Recipe filters passed')
