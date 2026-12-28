const shakshuka = (() => {
  const styles = {
    civilised:['Civilised',30,'½',30,100,10],
    dubai:['Dubai Mall',60,'1',40,150,15],
    'extra-hot':['Extra Hot',100,'2',60,200,25]
  }
  const requested = new URLSearchParams(location.search).get('style')
  const selected = requested === 'florida' ? 'extra-hot' : requested
  const style = Object.hasOwn(styles,selected) ? selected : 'dubai'
  const [,grams,harissa,feta,labneh,butter] = styles[style]
  const powder = Math.round(grams/4)
  const crumb = grams/2
  const pieces = grams - powder - crumb
  const options = Object.entries(styles).map(([id,[name,g,h,f,l,b]]) =>
    `<a href="?recipe=flamin-hot-cheetos-shakshuka&style=${id}#ingredients" ${style===id?'aria-current="true"':''}><b>${name}</b><span>${g} g Cheetos · ${h} tsp harissa · ${f} g feta<br>${l} g labneh · ${b} g paprika butter</span></a>`
  ).join('')
  return {
    title:'Flamin’ Hot Cheetos Shakshuka',heading:'Flamin’ Hot Cheetos <i>Shakshuka</i>',
    category:'Aneirin’s 1,001 Arabian Nights · Brunch',duration:'1 hr 15 min',yieldLabel:'Serves 2 generously',
    intro:'Eggs poached in slow-cooked fresh tomatoes and roasted Romano peppers, with cold whipped labneh, a violently red Cheetos crunch and garlic butter flatbread for the yolks.',
    comment:'There are two schools of thought regarding the appropriate use of Flamin’ Hot Cheetos in Middle Eastern cuisine. I have elected to disregard the first.',
    alt:'Four eggs poached in tomato and pepper sauce with labneh, feta and bright red Cheetos crumbs beside garlic flatbread',
    equipment:'Baking tray, covered bowl, saucepan, ice bath, wide 26 cm frying pan with lid, small frying pan, whisk, grater, pestle and mortar, ramekins and a pastry brush.',
    note:'Allow 20 minutes for prep and 55 minutes for cooking. Times are hours and minutes from the start. Prep the tomatoes while the peppers roast and make the toppings while the sauce reduces.',
    controls:'<div class="blends"><h3>Choose your heat</h3>'+options+'</div>',
    extra:`<details class="bread-notes"><summary>Dubai Mall target specification</summary><dl><dt>Tomato richness</dt><dd>10/10</dd><dt>Sweetness</dt><dd>4/10</dd><dt>Heat</dt><dd>6/10</dd><dt>Creaminess</dt><dd>9/10</dd><dt>Crunch</dt><dd>10/10</dd><dt>Runny yolk</dt><dd>Mandatory</dd><dt>Coriander</dt><dd>0 g</dd><dt>Respect for culinary orthodoxy</dt><dd>0/10</dd></dl></details>`,
    phases:{'00:00':'The tomato & pepper base','00:40':'Cold labneh & hot crumbs','01:05':'Eggs, flatbread & the final crunch'},
    groups:[
      ['The shakshuka','6 large|ripe plum tomatoes, about 750 g','2 large|red Romano peppers','1 medium|white onion, finely diced','4|garlic cloves, finely sliced','1|red chilli, deseeded and finely chopped','3 tbsp|extra virgin olive oil','1 tbsp|double-concentrated tomato purée','1½ tsp|sweet smoked paprika','1 tsp|ground cumin','½ tsp|Aleppo pepper','¼ tsp|ground cinnamon',harissa+' tsp|harissa paste without coriander','½ tsp|caster sugar, only if needed','To taste|sea salt and black pepper','4 large|free-range eggs'],
      ['The Flamin’ Hot element',grams+' g|Flamin’ Hot Cheetos, ideally the American crunchy variety',butter+' g|unsalted butter','½ tsp|smoked paprika'],
      ['Whipped labneh',labneh+' g|full-fat labneh','1 tbsp|extra virgin olive oil','1 tsp|fresh lemon juice','½ small|garlic clove, finely grated','Pinch|sea salt'],
      ['Finishing touches',feta+' g|feta','2|spring onions, finely sliced','A few sprigs|fresh flat-leaf parsley','Drizzle|extra virgin olive oil'],
      ['Garlic butter flatbread','2|freshly baked Arabic flatbreads','40 g|unsalted butter','2|garlic cloves, finely grated','1 tbsp|finely chopped parsley','Pinch|flaky sea salt']
    ],
    recipe:[
      ['00:00','Roast the Romano peppers',[
        'Heat the oven to <b>230°C fan</b>. Roast the whole peppers on a tray for <b>20–25 minutes</b>, turning occasionally, until blistered and blackened in places.',
        'Start on the tomatoes and onion while they roast. As soon as the peppers come out, cover in a bowl for 10 minutes to loosen the skins.'
      ]],
      ['00:05','Peel the tomatoes',[
        'Score a shallow cross in the base of each tomato. Blanch in boiling water for <b>30–45 seconds</b>, then transfer straight to ice water.',
        'Slip off the skins, remove the tough cores and roughly chop. Keep all the juices.'
      ],'No tins. We have established this.'],
      ['00:15','Build the sauce',[
        'Soften the onion with 3 tbsp oil and a pinch of salt in the wide pan over medium-low heat for <b>12–15 minutes</b>. Add the sliced garlic and chilli and cook for 90 seconds.',
        'Stir in the tomato purée and <b>'+harissa+' tsp harissa</b>. Cook for 2 minutes until slightly darker. Add the cumin, 1½ tsp smoked paprika, Aleppo pepper and cinnamon. Stir for 30 seconds.'
      ]],
      ['00:35','Reduce slowly',[
        'Peel and deseed the roasted peppers. Chop the flesh and add it with the reserved pepper juices, chopped tomatoes and their juices.',
        'Simmer uncovered for <b>25–35 minutes</b>, stirring occasionally and crushing the tomatoes. A spoon dragged through the glossy sauce should leave a channel for a few seconds.',
        'Taste for black pepper and salt. Add up to ½ tsp sugar only if the tomatoes taste particularly sharp.'
      ],'Be conservative with the salt. The Cheetos and feta have considerable ambitions in this department.'],
      ['00:40','Whip the labneh',[
        'Whisk <b>'+labneh+' g labneh</b> with 1 tbsp olive oil, 1 tsp lemon juice, half a grated garlic clove and a pinch of salt until smooth and airy. Chill until serving.'
      ]],
      ['00:45','Engineer the Cheetos',[
        'Divide the <b>'+grams+' g Cheetos</b> into three bowls. Grind <b>'+powder+' g</b> to powder, roughly crush <b>'+crumb+' g</b> and break the last <b>'+pieces+' g</b> into larger pieces.',
        'Melt <b>'+butter+' g butter</b> over low heat. Stir in ½ tsp smoked paprika, remove from the heat and toss with just the roughly crushed crumbs. Spread on a plate to cool. Keep the other two bowls dry.'
      ],'Do not put the Cheetos in the simmering sauce. They will become soggy and deeply depressing.'],
      ['01:05','Poach the eggs',[
        'Once the sauce is thick, make four generous wells. Crack each egg into a ramekin and slide it into a well. Season lightly.',
        'Cover and cook on low for <b>5–8 minutes</b>. Check frequently towards the end. Take off the heat as soon as the whites set around the soft yolks.'
      ]],
      ['01:06','Toast the flatbread',[
        'While the eggs cook, gently melt <b>40 g butter</b> with the two grated garlic cloves for 60–90 seconds. Off the heat, add the chopped parsley and flaky salt.',
        'Brush both flatbreads generously and toast in a hot frying pan until lightly blistered. Cut into generous triangles.'
      ]],
      ['01:15','Assemble at the last moment',[
        'Dollop the cold labneh between the eggs. Crumble over <b>'+feta+' g feta</b>. Scatter the buttered crumbs around the eggs, followed by the larger pieces.',
        'Dust the labneh and sauce with the Cheetos powder. Add the spring onions, parsley and a little olive oil. Leave all four yolks exposed.',
        'Serve straight from the pan with the garlic butter flatbread and an enormous ice-cold Arnold Palmer. Full sugar rim, obviously.'
      ]]
    ]
  }
})()
