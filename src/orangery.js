const orangery = {
  'peach-iced-tea': {
    title:'Tè freddo alla pesca · Peach iced tea',
    heading:'Tè freddo <i>alla pesca</i>',
    category:'The Orangery · Peach iced tea',
    duration:'3 hr 30 min', yieldLabel:'Makes 1.5 litres',
    intro:'Golden, clear and unapologetically sweet. Six ripe peaches, a little vanilla and just enough jasmine to make you wonder why the iced tea smells so beautiful.',
    comment:'I have spent considerably more money than I care to disclose trying to establish why European hotels can make peach iced tea and the British cannot. These are my findings.',
    alt:'Amber peach iced tea with clear ice, white peach and a blue-and-white striped straw beside a glass carafe',
    equipment:'Large bowl, saucepan, wooden spoon, fine sieve, muslin, kettle, thermometer, teapot, tea strainer, 2-litre measuring jug, glass carafe, silver tray and six tall, thin glasses.',
    note:'About 30 minutes of hands-on work. The schedule includes 30 minutes for the peaches to release their juice and at least 2 hours in the fridge. Allow an extra half hour for a longer soak.',
    phases:{'00:00':'The peach syrup','01:10':'Ceylon & jasmine','01:25':'Blend & chill','03:30':'The silver tray'},
    groups:[
      ['Fresh peach syrup','4|exceptionally ripe yellow peaches','2|ripe white peaches','120 g|golden caster sugar','300 ml|cold filtered water','½|vanilla pod, split lengthways','2 strips|lemon zest, unwaxed, without the white pith','1 tbsp|freshly squeezed lemon juice','Tiny pinch|sea salt'],
      ['The tea','1 litre|filtered water, plus extra to top up if needed','10 g|loose-leaf Ceylon black tea','2 g|loose-leaf jasmine green tea'],
      ['To serve','1|firm, ripe white peach','18|large, clear ice cubes','6 sprigs|fresh mint, optional','6|blue-and-white striped straws']
    ],
    recipe:[
      ['00:00','Slice the peaches',[
        'Wash the <b>4 yellow peaches and 2 soft white peaches</b>. Keep the firmer white peach for serving.',
        'Stone the fruit and cut each peach into eighths, leaving the skins on. Toss gently in a bowl with <b>120 g golden caster sugar</b>.'
      ],'Yellow peaches give the tea its colour and depth. White peaches bring the perfume.'],
      ['00:05','Let the sugar draw out the juice',[
        'Leave for <b>30 minutes</b>, or a full hour if you have the patience. By the end, you should have a pool of fragrant peach syrup in the bottom of the bowl.'
      ]],
      ['00:35','Simmer very gently',[
        'Tip the fruit and every drop of juice into a saucepan. Add <b>300 ml filtered water</b>, the split half vanilla pod, 2 strips of lemon zest and a tiny pinch of sea salt.',
        'Bring to a bare simmer. Cook for <b>15–20 minutes</b>, occasionally pressing the fruit gently with the back of a wooden spoon. Stop while the slices still hold their shape.'
      ],'Vanilla rounds out the fruit, the zest adds brightness and a little salt brings out the sweetness. Keep the heat low to preserve the fresh peach flavour.'],
      ['00:55','Leave to infuse',[
        'Take the pan off the heat and leave for <b>15 minutes</b>. Line a fine sieve with clean muslin and set it over a bowl.'
      ]],
      ['01:10','Strain with restraint',[
        'Pour the contents of the pan into the lined sieve. Let the syrup drip through under its own weight while you brew the tea. <b>Resist the urge to squeeze the fruit.</b> That’s how pulp ends up in the glass.'
      ]],
      ['01:12','Give the jasmine one minute',[
        'Heat <b>1 litre filtered water to 90°C</b>. Pour it over <b>10 g loose-leaf Ceylon black tea</b> and set a timer for 2 minutes.',
        'At the two-minute mark, add <b>2 g jasmine green tea</b>. Steep for exactly <b>1 more minute</b>. Strain immediately into a heatproof jug and let the tea cool slightly.'
      ],'Ceylon gives the drink its bright, clean backbone. You should smell the peaches first and only just catch the jasmine.'],
      ['01:25','Blend to taste',[
        'Once strained, stir <b>1 tbsp fresh lemon juice</b> into the syrup. Remove the vanilla pod and zest from the fruit and save the peaches for Greek yoghurt in the morning.',
        'Start with <b>three quarters of the syrup</b>. Stir it into the tea, taste and add more a little at a time, keeping an eye on the 1.5-litre mark. Reserve any surplus syrup.',
        'Top up with cold filtered water if needed to make <b>1.5 litres</b>. Cover and refrigerate for <b>at least 2 hours</b>. Taste again when thoroughly cold, as the sweetness will be less pronounced.'
      ],'For a leisurely afternoon, freeze some finished tea in an ice tray ahead of time. The last glass will be as peachy as the first.'],
      ['03:30','Serve on a silver tray',[
        'Cut <b>12 paper-thin crescents</b> from the reserved white peach. Slip two into each tall, thin glass with three large clear ice cubes.',
        'Pour over the chilled tea. Add a small sprig of mint if you like, and a blue-and-white striped straw, obviously. Bring the rest to the table in a glass carafe on a silver tray.'
      ]]
    ]
  }
}

const vanillaSyrup = `<details class="syrup">
  <summary>Make the house vanilla syrup</summary>
  <p>Allow 40 minutes, plus cooling. Split <b>1 Madagascan vanilla pod</b> and scrape out the seeds. Put both pod and seeds in a small pan with <b>100 g white caster sugar</b>, <b>100 ml filtered water</b> and a tiny pinch of sea salt.</p>
  <p>Heat gently until the sugar dissolves. Simmer for <b>3 minutes</b>, take off the heat and infuse for <b>30 minutes</b>. Strain into a clean bottle, cool and refrigerate.</p>
</details>`

orangery['hazelnut-hot-chocolate'] = {
  title:'Hazelnut oat milk hot chocolate', heading:'La cioccolata <i>alla nocciola</i>',
  category:'The Orangery · Hot chocolate', duration:'35 min', yieldLabel:'Makes 2 generous cups',
  intro:'Roasted hazelnuts steeped in oat milk, two kinds of chocolate and a soft cloud of praline Chantilly. Rich enough to coat a spoon, silky enough to drink.',
  comment:'I have never understood why skiing holidays involve quite so much skiing when one could simply remain in the hotel drinking this.',
  alt:'Hazelnut hot chocolate in a porcelain cup with praline Chantilly, roasted hazelnuts and chocolate curls',
  equipment:'Baking tray, saucepan, fine sieve, heatproof jug, whisk, chilled mixing bowl, stick blender, thermometer and two wide porcelain cups with saucers.',
  note:'Times are in minutes and seconds, starting with a preheated oven. Make the Chantilly during the 15-minute infusion.',
  phases:{'00:00':'Roast & infuse','13:00':'Hazelnut Chantilly','27:00':'The chocolate emulsion'},
  groups:[
    ['Roasted hazelnut infusion','40 g|whole blanched hazelnuts','450 ml|barista oat milk','½|vanilla pod, split lengthways'],
    ['Hot chocolate','65 g|milk chocolate, 35–40% cocoa','20 g|dark chocolate, 65–70% cocoa','25 g|pure roasted hazelnut butter','12 g|light muscovado sugar','2 tsp|Dutch-process cocoa powder','1 generous pinch|fine sea salt'],
    ['Praline Chantilly','100 ml|cold double cream','15 g|smooth hazelnut praline paste','1 tsp|icing sugar','A few drops|vanilla extract'],
    ['To finish','A few|milk chocolate shavings','A dusting|cocoa powder']
  ],
  extra:vanillaSyrup,
  recipe:[
    ['00:00','Roast the hazelnuts',[
      'Heat the oven to <b>160°C fan</b>. Spread the <b>40 g hazelnuts</b> on a tray and roast for <b>10–12 minutes</b>, shaking halfway through.',
      'Once deeply golden and fragrant, reserve a few for the cups. Roughly crush the rest. Meanwhile, scrape the seeds from the split vanilla pod.'
    ]],
    ['10:00','Infuse the oat milk',[
      'As soon as the nuts are ready, put the crushed hazelnuts, <b>450 ml oat milk</b>, vanilla seeds and scraped pod in a saucepan.',
      'Bring gently to steaming point. Remove from the heat, cover and leave to infuse for <b>15 minutes</b>. Set a timer now.'
    ],'The roasted nuts flavour the milk itself. The hazelnut butter goes in later for body.'],
    ['13:00','Whisk the praline Chantilly',[
      'Combine <b>100 ml cold double cream</b>, <b>15 g hazelnut praline paste</b>, 1 tsp icing sugar and a few drops of vanilla extract in a cold bowl.',
      'Whisk to soft peaks. The tip should curl over when you lift the whisk. Refrigerate until ready to serve.'
    ]],
    ['18:00','Prepare the chocolate',[
      'Finely chop <b>65 g milk chocolate</b> and <b>20 g dark chocolate</b>. Chop the reserved nuts more finely and shave a few extra curls of milk chocolate for the finish.',
      'Warm two wide porcelain cups. When the infusion timer rings, strain the milk into a jug, pressing the nuts gently. Rinse the pan.'
    ]],
    ['27:00','Build a glossy emulsion',[
      'Whisk <b>2 tsp cocoa</b> and <b>12 g light muscovado</b> with a splash of infused milk in the clean pan. Work out any lumps before pouring in the rest. Heat gently until steaming.',
      'Off the heat, add both chocolates, <b>25 g hazelnut butter</b> and a generous pinch of salt. Wait <b>30 seconds</b>, then whisk in small circles from the centre outwards until glossy.'
    ]],
    ['32:00','Blend until silky',[
      'Blend for <b>15–20 seconds</b> with the head of the stick blender submerged to avoid excess foam. Gently reheat to <b>65–70°C</b>.',
      'Dip in a spoon. The chocolate should leave a light coating, then flow freely back into the pan.'
    ]],
    ['35:00','Serve in warmed cups',[
      'Divide between the warmed cups. Float a generous spoonful of hazelnut Chantilly on each and finish with the chopped roasted nuts, milk chocolate curls and the faintest dusting of cocoa.',
      'Set each cup on its saucer. A small silver spoon is essential.'
    ],'The intended balance is 8/10 for sweetness, 9/10 for richness and 9/10 for hazelnut.']
  ]
}

const matchaOptions = {
  hotel:['Elegant hotel café',20,3,5],
  classic:['Blank Street-inspired',30,3,10],
  aneirin:['Aneirin at home, unsupervised',40,2.5,15]
}
function matchaRecipe(style) {
  const [,chocolate,matcha,syrup] = matchaOptions[style]
  const options = Object.entries(matchaOptions).map(([id,[name,c,m,s]])=>
    `<a href="?recipe=white-chocolate-iced-matcha&style=${id}#ingredients" ${id===style?'aria-current="true"':''}><b>${name}</b><span>${c} g chocolate · ${m} g matcha · ${s} ml syrup</span></a>`
  ).join('')
  return {
    title:'White chocolate iced matcha latte', heading:'White chocolate <i>iced matcha latte</i>',
    category:'The Orangery · Iced oat latte', duration:'10 min', yieldLabel:'Makes 1 large glass',
    intro:'Inspired by Blank Street. Silky white chocolate and chilled oat milk under a layer of vivid jade matcha, with just enough grassy freshness to balance the sweetness.',
    comment:'One of the principal obstacles to my relocation to Amsterdam was the absence of a satisfactory white chocolate iced matcha. I have taken matters into my own hands.',
    alt:'Layered white chocolate and iced matcha oat latte with a blue-and-white straw by an Amsterdam canal',
    equipment:'Fine sieve, two small bowls, small saucepan, bamboo matcha whisk, thermometer and a tall, straight-sided 450 ml glass.',
    note:'Times are in minutes and seconds. Have your vanilla syrup ready before you start. Choose your sweetness in Ingredients to update the quantities throughout.',
    phases:{'00:00':'White chocolate cream','04:00':'Whisk the matcha','08:00':'The final pour'},
    controls:'<div class="blends"><h3>Choose your sweetness</h3>'+options+'</div>',
    extra:vanillaSyrup,
    groups:[
      ['White chocolate cream',chocolate+' g|white chocolate, 30–35% cocoa butter','30 ml|barista oat milk',syrup+' ml|vanilla syrup, total','Tiny pinch|fine sea salt'],
      ['Matcha',matcha+' g|Japanese matcha','50 ml|filtered water at 75°C'],
      ['To assemble','170 ml|chilled barista oat milk','100–120 g|large ice cubes','1|blue-and-white striped straw']
    ],
    recipe:[
      ['00:00','Make the white chocolate cream',[
        'Finely chop <b>'+chocolate+' g white chocolate</b> into a small bowl. Heat <b>30 ml oat milk</b> until steaming, pour over the chocolate and leave for <b>1 minute</b>.',
        'Stir until glossy and smooth, then add <b>5 ml vanilla syrup</b> and a tiny pinch of sea salt.'
      ]],
      ['02:00','Cool it gradually',[
        'Measure <b>170 ml chilled oat milk</b>. Slowly whisk <b>50 ml</b> of it into the white chocolate cream, a little at a time. Keep the remaining <b>120 ml</b> cold.'
      ],'This gentle change in temperature helps keep the cocoa butter from setting into little flecks when the drink meets the ice.'],
      ['04:00','Sift & whisk',[
        'Sift <b>'+matcha+' g matcha</b> into a second bowl. Measure <b>50 ml water at 75°C</b>. Work about 10 ml into the powder to make a smooth paste.',
        'Pour in the remaining 40 ml. Whisk in a rapid W motion for <b>20–30 seconds</b> until the surface is covered with fine green bubbles. Let it cool briefly.'
      ]],
      ['08:00','Build the ivory layer',[
        'Pour the white chocolate cream into a <b>450 ml glass</b>. Add the remaining <b>120 ml chilled oat milk</b>'+(syrup>5?' and the last <b>'+(syrup-5)+' ml vanilla syrup</b>':'')+'. Stir thoroughly.',
        'Add <b>100–120 g large ice cubes</b>, leaving space for the matcha.'
      ]],
      ['10:00','Pour the jade layer',[
        'Hold a spoon just above the ice, curved side up. Pour the matcha slowly over the back of it so the green settles above the ivory oat milk.',
        'Finish with a blue-and-white striped straw. Serve immediately and stir before drinking.'
      ],'No whipped cream, no dusting of matcha. The two colours are the decoration.']
    ]
  }
}
const requestedBlend = new URLSearchParams(location.search).get('style')
orangery['white-chocolate-iced-matcha'] = matchaRecipe(Object.hasOwn(matchaOptions,requestedBlend)?requestedBlend:'classic')
