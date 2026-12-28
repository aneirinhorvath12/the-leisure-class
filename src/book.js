const params = new URLSearchParams(location.search)
const chapters = [
  {name:'Home Comforts', art:'comforts',intro:'The dinners I’d like to come home to on a cold Sunday evening. There is a slight logistical difficulty in that I’m also the person making them.', items:['savoyarde','spiced-duck-breast','paella-de-carne']},
  {name:'The Essentials', art:'essentials',intro:'I have quite strong views on how to fry an egg. It seemed sensible to establish this early on so you can make an informed decision about the rest of the book.', items:['scrambled-eggs','sunny-side-up','heirloom-tomato-goats-cheese-frittata','rosti']},
  {name:'Midnight in Jaipur', art:'indian',intro:'My idea of a perfect Friday evening involves a very sweet lamb korma, a warm naan and the little bit of sauce that collects in the corners of the foil container.', items:['lamb-korma','peshwari-naan','baked-eggs-in-spiced-dal']},
  {name:'La Dolce Vita', art:'italian',intro:'A ripe tomato, a little olive oil and a long lunch somewhere on the Amalfi Coast. I’ve included instructions for making the spaghetti by hand in case, like me, you’re in Surrey.', items:['spaghetti-alla-chitarra','sugo-di-pomodoro']},
  {name:'The Orangery', art:'orangery',intro:'I’d like to be able to order something genuinely exciting to drink at four in the afternoon without having to explain why I’m not drinking. Ideally it would arrive in a very tall glass.', items:['peach-iced-tea','hazelnut-hot-chocolate','white-chocolate-iced-matcha']},
  {name:'The Cheesecake Factory', art:'cheesecake-factory',intro:'The weather in Dubai is reliable, the brown bread is warm and the Arnold Palmer is possibly the best thing I’ve ever drunk. By the time dinner arrives I’m delighted to discover I’ve also paid for tomorrow’s.', items:['honey-molasses-brown-bread','arnold-palmer']},
  {name:'Aneirin’s 1,001 Arabian Nights', art:'arabian-nights',intro:'I love the point in a Lebanese restaurant when the waiter starts rearranging the little plates to make room for the rest of what I’ve ordered. I’m hoping to recreate that moment at home.', featured:['warak-enab-bi-zeit','flamin-hot-cheetos-shakshuka','warak-enab-bi-lahme'], items:[...Object.keys(vineLeaves),'flamin-hot-cheetos-shakshuka']},
  {name:'La Vie en Rose', art:'la-vie-en-rose',intro:'I’d quite like to live above a little pâtisserie in Paris. In the meantime I’ve arranged to get up at an ungodly hour and run the downstairs part myself.', items:Object.keys(patisserie)},
  {name:'The Ramen Bar', art:'ramen-bar',intro:'Extra crispy chicken, crispy duck, another half a marinated egg and could you leave off the nori please? I’ve put the usual order in writing.', items:['t22-deluxe']},
  {name:'A Night in Bangkok', art:'bangkok',intro:'I came back from Thailand determined to find a particular bowl of soup. I could remember how lovely it was to eat and absolutely nothing about what it was called. Hence the four soups.', items:Object.keys(bangkok), featured:['gaeng-jued','guay-tiew-nam-sai','jok']},
  {name:'The Great Hall', art:'great-hall',intro:'I’ve taken the liberty of revising the school menu. We’ll keep the long oak tables, light the candles and begin with pudding.', items:Object.keys(greatHall)},
  {name:'The Emperor’s Table', art:'emperors-table',intro:'I like a Chinese restaurant where the menu is bound in leather, the tea arrives without being ordered and the table revolves. I’ve made very little progress on the table.', items:Object.keys(emperorsTable)}
]
const coming = ['Casa Aneirin','The Laboratory — Molecular gastronomy']
const dishes = {savoyarde:supper, ...breakfasts, ...indian, ...italian, ...duck, 'paella-de-carne':paella, ...orangery, ...cheesecakeFactory, ...vineLeaves, ...patisserie, 'flamin-hot-cheetos-shakshuka':shakshuka, 't22-deluxe':t22, ...bangkok, ...greatHall, ...emperorsTable}
const normal = s => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/[-|]/g,' ')
const pantry = {
  'Meat, shellfish & eggs':['Beef fillet','Char siu','Chicken breast','Chicken skin','Chicken thighs','Chicken wings','Cumberland sausages','Duck breast','Eggs','Lamb shoulder','Minced lamb','Minced pork','Pork collar','Pork loin','Pork neck bones','Pork shoulder','Pork skin','Pork spare ribs','Pork tenderloin','Prawns','Scallops','Venison salami','Whole duck'],
  'Fruit & vegetables':['Apples','Beansprouts','Black garlic','Black truffle','Broccoli','Carrots','Chilli','Chinese cabbage','Chinese kale','Cucumbers','Daikon','Dates','Garlic','Ginger','Green beans','Leeks','Lemon','Lime','Mushrooms','Onions','Oranges','Pak choi','Peaches','Potatoes','Raspberries','Romano peppers','Sauerkraut','Shallots','Shiitake mushrooms','Shimeji mushrooms','Spring onions','Tomatoes','Vine leaves','Yuzu juice'],
  'Dairy':['Butter','Comté','Crème fraîche','Double cream','Feta','Ghee','Goat’s cheese','Gruyère','Ice cream','Labneh','Parmesan','Whole milk','Yoghurt'],
  'Herbs & seasoning':['Aleppo pepper','Allspice','Basil','Bay leaf','Black pepper','Cardamom','Chives','Cinnamon','Cumin','Curry powder','Dill','Five-spice powder','Garam masala','Harissa','Lebanese seven spice','Mint','Nutmeg','Parsley','Pink peppercorns','Rosemary','Saffron','Salt','Sesame seeds','Smoked paprika','Star anise','Thyme','Turmeric','Vanilla','White pepper'],
  'Tea & drinks':['Assam black tea','Ceylon black tea','Espresso powder','Ice cubes','Jasmine green tea','Matcha','Oat milk','Vanilla syrup'],
  'Bread & cupboard':['00 flour','Almonds','Baldo rice','Basmati rice','Beef stock','Black sesame paste','Black treacle','Bomba rice','Bread flour','Brown sugar','Calvados','Caster sugar','Cheetos','Chicken stock','Chinkiang vinegar','Chocolate truffle shells','Cider vinegar','Cocoa powder','Coconut cream','Condensed milk','Cornflour','Cornmeal','Currants','Dark chocolate','Dijon mustard','Dry apple cider','Duck fat','Duck stock','Egg noodles','Egg tofu','Flatbread','Gelatine','Glass noodles','Glutinous rice flour','Grand Marnier','Granulated sugar','Hazelnuts','Hoisin sauce','Honey','Icing sugar','Jasmine rice','Kansui','Kombu','Lamb stock','Maltose','Maple syrup','Merlot','Milk chocolate','Molasses','Muscovado sugar','Neutral oil','Olive oil','Pectin NH','Peshwari naan','Pine nuts','Plain flour','Pomegranate molasses','Pork broth','Potato starch','Red fermented bean curd','Rice flour','Rice noodles','Rice vermicelli','Rice vinegar','Rock sugar','Rolled oats','Semolina','Sesame oil','Shaoxing wine','Short-grain rice','Sourdough','Soy sauce','Sugar','Sweet bean paste','T45 flour','T55 flour','Tapioca starch','Tomato ketchup','Vegetable oil','Vegetable shortening','Wheat starch','White chocolate','White wine vinegar','Wholegrain mustard','Wonton wrappers','XO sauce','Yeast']
}
function ingredientsOf(dish) {
  const lines = dish.groups.flatMap(group=>group.slice(1)).map(normal)
  return Object.values(pantry).flat().filter(name=>{
    if(name==='Eggs') return lines.some(line=>/\beggs?\b(?! (noodles|tofu))/.test(line))
    if(name==='Vine leaves') return lines.some(line=>line.includes('vine leaves'))
    if(name==='Potatoes') return lines.some(line=>/\bpotato(?:es)?\b(?! starch)/.test(line))
    if(name==='Tomatoes') return lines.some(line=>/\btomato(?:es)?\b(?! ketchup)/.test(line))
    if(name==='Rice flour') return lines.some(line=>line.includes('rice flour')&&!line.includes('glutinous rice flour'))
    const term = normal(name).replace(/ies$/, '').replace(/ches$/, 'ch').replace(/oes$/, 'o').replace(/s$/,'')
    return lines.some(line=>line.includes(term))
  })
}
const keys = Object.keys(dishes)
const versionsFor = k => dishes[k].versions || [dishes[k]]
const ingredientLists = Object.fromEntries(keys.map(k=>[k,versionsFor(k).map(ingredientsOf)]))
const index = Object.fromEntries(keys.map(k=>[k,[...new Set(ingredientLists[k].flat())]]))
function forIngredient(k,name) {
  return versionsFor(k)[ingredientLists[k].findIndex(list=>list.includes(name))] || dishes[k]
}
const arrow = '<svg aria-hidden="true" viewBox="0 0 32 18"><path d="M1 9h29m-8-8 8 8-8 8"/></svg>'
function row(k,photo=false,d=dishes[k]){
  const level=photo?'<span class="difficulty">'+classifications.get(k).difficulty+'</span>':''
  return '<a class="dishlink" href="'+escapeHTML(d.url||'?recipe='+k)+'">'+(photo?'<img alt="" src="'+(d.image||imageFor(k))+'">':'')+'<span>'+d.title+(d.favourite?' <span class="gold-star" role="img" aria-label="Aneirin’s Personal Favourite" title="Aneirin’s Personal Favourite">★</span>':'')+'</span><small>'+level+d.duration+'</small>'+arrow+'</a>'
}
function collections(){
  return '<div class="covers">'+chapters.map(({name,art,items,featured=items},i)=>`
  <section><a class="cover ${art}" href="?collection=${art}">
  <img src="${art}.webp" alt=""><div><small>Chapter ${String(i+1).padStart(2,'0')} · ${items.length} ${items.length===1?'recipe':'recipes'}</small><h2>${name}</h2>${arrow}</div></a>
  ${featured.slice(0,3).map(k=>row(k)).join('')}</section>`).join('')+'</div><details class="upcoming"><summary>Forthcoming collections</summary><ul>'+coming.map(c=>'<li>'+c+'</li>').join('')+'</ul></details>'
}
function ingredientList(){
  return '<div class="pantry">'+Object.entries(pantry).map(([group,names])=>'<section><h2>'+group+'</h2>'+names.map(name=>{
    const n=keys.filter(k=>index[k].includes(name)).length
    return n?'<a href="?ingredient='+encodeURIComponent(name)+'">'+name+'<small>'+n+'</small></a>':''
  }).join('')+'</section>').join('')+'</div>'
}
function results(title,items,back='',intro='',ingredient=''){
  return '<section class="found">'+back+'<h2>'+title+'</h2>'+(intro?'<p class="chapter-intro">'+intro+'</p>':'')+(items.length?items.map(k=>row(k,true,ingredient?forIngredient(k,ingredient):dishes[k])).join(''):'<p>No recipes found. Try eggs, potatoes or butter.</p>')+'</section>'
}
const endorsements = `
<section class="endorsements">
  <h2>Endorsements</h2>
  <p>Things I recommend with a frequency that has become inconvenient for my friends.</p>
  <ol>
    <li>
      <div class="tag">No. 01 &nbsp; / &nbsp; Condiments</div>
      <h3>The Chilli Project</h3>
      <p><i>Birdy Verde Chilli Sauce</i></p>
      <blockquote>“I bought it to go with lamb, roast potatoes and green beans. I have since established that all three are optional.”</blockquote>
      <a href="https://www.chilliproject.co.uk/product-page/birdy-verde-chilli-sauce">Birdy Verde at The Chilli Project ↗</a>
    </li>
  </ol>
</section>`
