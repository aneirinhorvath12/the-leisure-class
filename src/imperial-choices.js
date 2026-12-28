function imperialChoice(key, styles, prepare) {
  const query = new URLSearchParams(location.search)
  const versions = styles.map((style,i)=>({
    ...prepare(style), style,
    image:key+(i?'-'+style:'')+'.webp',
    url:'?recipe='+key+(i?'&style='+style:'')
  }))
  const selection = query.get('recipe')===key && versions.find(v=>v.style===query.get('style'))
  return {...(selection || versions[0]), versions}
}

function siuMai(style) {
  const imperial=style==='imperial', truffle=style==='truffle'
  const variant=imperial?'Imperial':truffle?'Black truffle':'Classic'
  const filling=imperial
    ? ['220 g|raw king prawns, peeled and deveined','120 g|raw scallop meat, patted dry','2 tsp|XO sauce']
    : [truffle?'220 g|minced Ibérico pork shoulder':'220 g|minced pork shoulder','120 g|raw king prawns, peeled and deveined',(truffle?'2':'3')+'|dried shiitake mushrooms',...(truffle?['2 tsp|black truffle paste']:[])]
  const garnish=imperial?['1 tsp|extra XO sauce to finish']:truffle?['A little|fresh black truffle for shaving']:['A few drops|toasted sesame oil','To serve|Chinese chilli oil']
  const start=imperial?'00:00':'00:30'
  return {
    title:imperial?'Imperial prawn & scallop siu mai':truffle?'Black truffle siu mai':'Pork & prawn siu mai',
    heading:(imperial?'Prawn &amp; scallop':truffle?'Black truffle':'Pork &amp; prawn')+' <i>siu mai</i>',
    category:'Cantonese · 燒賣', aliases:'shumai shui mai siu mai dim sum 烧卖 '+variant,
    variant, detail:imperial?'Scallop & XO':truffle?'Ibérico pork':'Pork & prawn',
    duration:imperial?'1 hr 10 min':'1 hr 35 min', serves:4, yieldLabel:'Makes 20 · Serves 4',
    intro:imperial?'King prawn and finely diced scallop in an open golden wrapper, finished with a little of the shredded seafood from a jar of XO sauce.':truffle?'Ibérico pork, hand-chopped prawn and shiitake with black truffle worked through the filling and a fresh shaving over each hot dumpling.':'Open-topped dumplings with golden pleated sides, little pieces of king prawn, juicy pork shoulder and finely diced shiitake. A spot of carrot on each one.',
    comment:'I find the little bamboo baskets give an entirely misleading impression of how much I’ve ordered.',
    credit:imperial?'Inspired by the XO prawn and scallop shui mai at Hakkasan Mayfair':'Folding technique inspired by Dan Hong at SBS Food',
    source:imperial?'https://hakkasan.com/mayfair-london/menus/a-la-carte/':'https://www.sbs.com.au/food/recipe/hong-kong-siu-mai/ywfxcq9qh',
    alt:imperial?'Open prawn and scallop dumplings with a small mound of amber XO sauce on each.':truffle?'Four golden siu mai with paper-thin shavings of fresh black truffle.':'Four open-topped pork and prawn siu mai with finely minced carrot in a bamboo basket.',
    equipment:'Sharp knife, mixing bowl, teaspoon, kitchen scissors, bamboo steamer, perforated parchment and a fine probe thermometer.'+(truffle?' A truffle slicer or fine grater for serving.':''),
    note:imperial?'Choose a good XO sauce and check the label for seafood and other allergens. Chill the filling before shaping. Allow 8–10 minutes per basket.':'The timings include 30 minutes to soften the shiitake and 30 minutes to chill the filling. Allow 8–10 minutes per basket and steam in batches if necessary.',
    groups:[
      [variant+' filling',...filling],
      ['The seasoning','1 tbsp|cornflour','2 tsp|light soy sauce','1 tsp|Shaoxing wine','1 tsp|toasted sesame oil','1 tsp|caster sugar','½ tsp|finely grated ginger','¼ tsp|ground white pepper','1 tbsp|cold water'],
      ['To wrap & finish','20|thin yellow siu mai or wonton wrappers','½ small|carrot, very finely minced',...garnish]
    ],
    phases:{'00:00':'The '+variant.toLowerCase()+' filling',[imperial?'00:15':'00:40']:'The golden wrappers',[imperial?'00:58':'01:23']:'Steaming & serving'},
    recipe:[
      ...(imperial?[]:[['00:00','Soak the shiitake',[
        'Cover the dried shiitake with hot water and leave for <b>30 minutes</b>. Squeeze dry, discard the stalks and finely dice the caps.',
        'Meanwhile, mince the carrot very finely. Line the bamboo baskets with perforated parchment.'
      ]]]),
      [start,'Give the filling some texture',[
        'Pat the prawns dry. Mince half into a sticky paste with the blade of a knife and cut the rest into small pieces.',
        imperial?'Finely dice the <b>120 g scallop meat</b>. Fold it through both textures of prawn with <b>2 tsp XO sauce</b>.':
          'Mix the prawns with <b>220 g minced '+(truffle?'Ibérico ':'')+'pork</b> and the diced shiitake.'+(truffle?' Work in <b>2 tsp black truffle paste</b>.':''),
        'Mix in the cornflour, soy, Shaoxing wine, sesame oil, sugar, ginger, white pepper and cold water. Beat in one direction for <b>2–3 minutes</b>, until sticky and springy.'
      ]],
      [imperial?'00:10':'00:35','Chill the mixture',[
        'Cover and refrigerate the filling for <b>30 minutes</b>. Clean the knife, worktop and board before shaping.'
      ]],
      [imperial?'00:15':'00:40','Prepare the wrappers',[
        ...(imperial?['Line the baskets with perforated parchment and mince the carrot finely.']:[]),
        'If the wrappers are square, snip off the corners to round them. Stack under a barely damp cloth so the edges stay soft. Wait until the filling has chilled for the full half hour.'
      ]],
      [imperial?'00:40':'01:05','Shape twenty open baskets',[
        'Make a loose ring with your thumb and forefinger. Lay a wrapper over the ring and use the back of a teaspoon to press about <b>20 g of filling</b> into the centre.',
        'Gather the wrapper up the sides, gently squeezing to keep the top open. Tap the base flat on the board. Smooth the exposed filling and add a tiny pinch of carrot.',
        'Repeat for all <b>20 dumplings</b>. Leave gaps between them in the baskets and keep later batches covered in the fridge.'
      ]],
      [imperial?'00:58':'01:23','Steam until just firm',[
        'Sit the basket over boiling water, clear of the surface. Cover and steam for <b>8–10 minutes</b> once the steam rises through the basket.',
        'Check the centre of a dumpling with a clean fine probe. Allow <b>75°C for 30 seconds</b>. The seafood should be firm and opaque throughout. Steam longer if necessary.'
      ]],
      [imperial?'01:10':'01:35','Finish at the table',[
        imperial?'Add a little extra XO sauce to the open top of each dumpling. Pick out a few of the fine strands with the tip of a spoon.':truffle?'Shave a little fresh black truffle over each dumpling while the steam is still rising.':'Dab each hot dumpling with a drop of toasted sesame oil. Pass the Chinese chilli oil separately.',
        'Serve five per person, straight from the bamboo baskets.'
      ]]
    ]
  }
}

function chowMein(style) {
  const beef=style==='mayfair', chicken=style==='chicken'
  const variant=beef?'Mayfair':chicken?'Chicken':'House'
  const extras=beef?[
    ['The fillet','220 g|beef fillet, sliced thinly across the grain','1 tsp|cornflour','1 tsp|light soy sauce','1 tsp|neutral oil'],
    ['The Merlot glaze','1|banana shallot, finely diced','1 clove|garlic, minced','60 ml|Merlot','40 ml|unsalted beef stock','1 tsp|freshly crushed black pepper','1 tsp|honey','10 g|unsalted butter']
  ]:chicken?[
    ['Velvet chicken','220 g|chicken breast, thinly sliced across the grain','1 tsp|light soy sauce','1 tsp|Shaoxing wine','2 tsp|cornflour','1 tbsp|cold water','1 tsp|neutral oil, plus a little for frying','⅛ tsp|bicarbonate of soda','80 g|fresh shiitake mushrooms, sliced']
  ]:[]
  return {
    title:beef?'Mayfair beef chow mein':chicken?'Velvet chicken chow mein':'Supreme soy chow mein',
    heading:(beef?'Mayfair beef':chicken?'Velvet chicken':'Supreme soy')+' <i>chow mein</i>',
    category:'Hong Kong · 豉油皇炒麵', aliases:'supreme soy chow mein Cantonese pan fried noodles '+variant,
    variant, detail:beef?'Beef & Merlot':chicken?'Shiitake':'Spring onion oil',
    duration:beef?'55 min':chicken?'45 min':'40 min', serves:2, yieldLabel:'Serves 2 · 4 as a side',
    intro:beef?'Seared fillet of beef in a black pepper and Merlot glaze, laid over a tangle of fine, crisp-edged egg noodles. Half the usual soy seasoning leaves room for the sauce.':chicken?'Silky slices of velveted chicken and fresh shiitake tossed through fine bronze noodles with spring onion oil, crisp shallots and garlic chives.':'Fine egg noodles with golden shimeji mushrooms, beansprouts and a gloss of homemade spring onion oil. Leave them alone in the wok long enough to catch at the edges.',
    comment:'I’m perfectly happy to go to a restaurant with two Michelin stars and order noodles.',
    source:beef?'https://hakkasan.com/mayfair-london/menus/a-la-carte/':'https://thewoksoflife.com/cantonese-soy-sauce-pan-fried-noodles/',
    credit:beef?'Inspired by Hakkasan Mayfair’s black pepper beef with Merlot':'Pan-frying technique from The Woks of Life',
    alt:beef?'Fine chow mein topped with sliced beef fillet in a glossy Merlot and black pepper glaze.':chicken?'Wok-fried noodles with tender chicken breast, shiitake and fine green spring onions.':'Golden pan-fried egg noodles with shimeji, crisp shallots and slivers of spring onion.',
    equipment:'Small saucepan, fine metal sieve, heatproof bowl, colander, clean tray, large wok and two spatulas or long chopsticks.'+(beef?' A second pan for the beef and glaze.':''),
    note:'The oil makes more than you need. Reserve the crisp shallots when you strain it. On a small hob, crisp the noodles in two batches so they have room to spread.',
    groups:[
      ['Spring onion oil','100 ml|groundnut or rapeseed oil','6|spring onions','2|banana shallots, thinly sliced','3 slices|fresh ginger'],
      ...extras,
      ['The noodles','300 g|fresh thin Hong Kong egg noodles for frying','100 g|beansprouts','100 g|shimeji mushrooms, trimmed','40 g|yellow or green garlic chives, cut into lengths','3|spring onions, finely julienned','2 tbsp|spring onion oil from above','1 tbsp|rendered duck fat','2 tbsp|crispy shallots from above'],
      beef?['Supreme soy · half measure','1½ tsp|premium light soy sauce','1 tsp|dark soy sauce','1 tsp|Shaoxing wine','½ tsp|caster sugar','¼ tsp|toasted sesame oil','⅛ tsp|ground white pepper']:
           ['Supreme soy seasoning','1 tbsp|premium light soy sauce','2 tsp|dark soy sauce','2 tsp|Shaoxing wine','1 tsp|caster sugar','½ tsp|toasted sesame oil','¼ tsp|ground white pepper']
    ],
    phases:{'00:00':'Spring onion oil','00:15':'The fine noodles',...(beef?{'00:25':'Beef fillet & Merlot'}:{}),[beef?'00:40':chicken?'00:30':'00:25']:'A very hot wok'},
    recipe:[
      ['00:00','Infuse the oil',[
        'Cut <b>6 spring onions</b> into lengths. Put them in a small saucepan with the two sliced shallots, ginger and <b>100 ml cold oil</b>.',
        'Warm gently for <b>12–15 minutes</b>, stirring often. Lift the shallots out as they turn golden. Drain on kitchen paper and keep <b>2 tbsp</b> to finish.'
      ]],
      ...(beef||chicken?[[ '00:05',beef?'Season the fillet':'Velvet the chicken',[
        beef?'Coat the sliced beef in <b>1 tsp each of cornflour, light soy and neutral oil</b>. Cover and refrigerate for 15 minutes. Dice the extra shallot and mince the garlic.':'Toss the chicken with <b>1 tsp each of light soy, Shaoxing wine and oil</b>, <b>2 tsp cornflour, 1 tbsp water and ⅛ tsp bicarbonate of soda</b>.',
        ...(chicken?['Cover and refrigerate for <b>15 minutes</b>. Keep the fresh shiitake separate for the wok.']:[]),
        'Keep an eye on the shallots in the oil while you work.'
      ]]]:[]),
      ['00:15','Strain and season',[
        'Strain the oil into a heatproof bowl. Set aside <b>2 tbsp</b> for the wok. Cool any surplus promptly and freeze in small portions.',
        'Mix the light and dark soy sauces, wine, sugar, sesame oil and white pepper from the seasoning list.'+(beef?' The listed quantities are already halved for the Merlot glaze.':'')
      ]],
      ['00:16','Dry the noodles',[
        'Blanch the noodles according to the packet, usually around <b>1 minute</b> for fresh noodles. Rinse briefly under cold water, drain and shake well.',
        'Spread over a clean tray to dry for about <b>10 minutes</b>. Separate the three julienned spring onions into white and green strands.'
      ],'The drier the surface, the more quickly those little crisp edges form.'],
      ...(chicken?[
        ['00:22','Cook the chicken',[
          'Heat a little additional neutral oil in the wok. Separate the slices as you stir-fry the chicken until fully cooked, working in batches as needed.',
          'Check the thickest piece reaches <b>75°C for 30 seconds</b>. Transfer to a clean warm plate and wipe the wok clean.'
        ]]
      ]:beef?[
        ['00:25','Sear the beef',[
          'Heat a separate wide frying pan until very hot. Sear the oiled strips in a single layer, turning to brown both sides. Lift onto a clean plate.',
          'Turn down the heat. Melt <b>10 g butter</b>, soften the diced shallot and garlic and add the crushed black pepper.'
        ]],
        ['00:30','Reduce the Merlot',[
          'Take the pan off the heat to pour in <b>60 ml Merlot</b>. Return to the heat and reduce to about <b>20 ml</b>, scraping up the browned bits.',
          'Add <b>40 ml beef stock and 1 tsp honey</b>. Simmer until syrupy. Set aside for the final toss so the beef stays tender.'
        ]]
      ]:[]),
      [beef?'00:40':chicken?'00:30':'00:25','Crisp both sides',[
        'Heat a large wok over high heat. Add half the duck fat and <b>1 tbsp spring onion oil</b>. Spread the noodles thinly and leave undisturbed for <b>2–3 minutes</b>, until golden underneath.',
        'Turn in sections, slipping the remaining duck fat underneath. Crisp the other side for a further <b>2–3 minutes</b>, then slide onto a plate.'
      ]],
      [beef?'00:47':chicken?'00:37':'00:32','Toss with supreme soy',[
        'Heat the other <b>1 tbsp spring onion oil</b>. Fry the shimeji'+(chicken?' and sliced shiitake':'')+' until golden. Add the spring onion whites.',
        'Return the noodles'+(chicken?' and the cooked chicken':'')+'. Separate the strands with two utensils. Pour the seasoning around the hot sides and lift the noodles through it until evenly bronze.',
        'Toss in the beansprouts. Cook until steaming hot throughout, adding the garlic chives and spring onion greens towards the end.'
      ]],
      [beef?'00:53':chicken?'00:44':'00:39',beef?'Glaze the fillet':'Scatter the shallots',[
        ...(beef?['Bring the Merlot glaze back to a simmer. Return the seared beef and its juices, turning briefly until hot, cooked to your liking and glossy.']:[]),
        'Lift the noodles into warm, shallow bowls.'+(beef?' Arrange the fillet over the top and spoon the remaining glaze over the beef.':'')+' Finish with the crisp shallots and serve immediately.'
      ]]
    ]
  }
}
