const khaoTom = (() => {
  // Per diner. The breakfast broth and garlic oil are full batches.
  const sizes = {
    continental:['Continental intentions',350,40,65,5,'½'],
    mandarin:['The Mandarin Oriental',500,60,100,10,'1'],
    late:['Breakfast at 2pm',600,85,150,12,'2']
  }
  const eggs = {
    none:['No egg','Clear broth throughout, including an egg-free pork mixture'],
    poached:['Soft-poached egg','Liquid golden yolk and a silky white'],
    jammy:['Six-and-a-half-minute egg','A jammy, slightly firmer centre'],
    ribbons:['Egg ribbons','Delicate strands of egg throughout the broth'],
    onsen:['Japanese onsen-style egg','Custard-soft texture · 45 minutes in a water bath']
  }
  const q = new URLSearchParams(location.search)
  const size = Object.hasOwn(sizes,q.get('size'))?q.get('size'):'mandarin'
  const egg = Object.hasOwn(eggs,q.get('egg'))?q.get('egg'):'poached'
  const [name,ml,rice,pork,ginger,oil]=sizes[size]
  const withEgg=egg!=='none'
  const [soy,garlic,juice,sugar,pepper,white,cold,pieces,season]={
    continental:['1⅓','⅔','⅔','⅓','⅛','2 tsp',20,'20–24','1½–2'],
    mandarin:['2','1','1','½','¼','1 tbsp',30,'30–36','2–3'],
    late:['3','1½','1½','¾','⅜','1½ tbsp',45,'45–54','2½–3½']
  }[size]
  const garlicTotal=oil==='½'?1:2*Number(oil)
  const water=Math.round(2*rice*165/120)
  const choices=(key,title,options,detail)=>`<div class="blends" id="breakfast-${key}"><h3>${title}</h3>`+
    Object.entries(options).map(([id,values])=>{
      const next={size,egg,[key]:id}
      return `<a href="?recipe=khao-tom&size=${next.size}&egg=${next.egg}#breakfast-${key}" ${id===({size,egg})[key]?'aria-current="true"':''}><b>${values[0]}</b><span>${detail(values)}</span></a>`
    }).join('')+'</div>'
  const controls=`<p data-breakfast="${size}-${egg}">Choose per person. The ingredients below serve two.</p>`+
    choices('size','Choose your breakfast',sizes,([,b,r,p,g,a])=>
      `${b} ml broth · ${r} g dry rice · ${p} g pork<br>${g} g ginger · ${a} tsp each of garlic oil and crispy garlic`)+
    choices('egg','Choose your egg',eggs,([,description])=>description)
  const onsen=egg==='onsen'
  const groups=[
    ['Breakfast broth · 3 litres','1.5 kg|chicken carcasses','750 g|chicken wings','250 g|pork neck bones','4.5 litres|cold filtered water, plus extra for blanching','1 medium|white onion, halved','200 g|daikon, peeled and thickly sliced','40 g|fresh ginger','6 cloves|garlic, lightly crushed','5|spring onions, whites only','1½ tsp|whole white peppercorns','8 g|yellow rock sugar','1½ tsp|fine sea salt'],
    ['Hom Mali rice',2*rice+' g|Thai Hom Mali jasmine rice',water+' ml|filtered water'],
    ['Moo sap · seasoned pork',2*pork+' g|minced pork shoulder, about 15% fat',soy+' tsp|Thai light soy sauce',garlic+' clove|garlic, finely grated',juice+' tsp|fresh ginger juice',sugar+' tsp|caster sugar',pepper+' tsp|freshly ground white pepper',juice+' tsp|cornflour',...(withEgg?[white+'|beaten egg white, extra to the two topping eggs']:[]),cold+' ml|ice-cold chicken broth set aside separately',pepper+' tsp|toasted sesame oil'],
    ['Golden garlic & chicken oil','6 cloves|garlic, finely chopped','2 tbsp|rendered chicken fat from the stock','2 tbsp|neutral rapeseed oil','Small pinch|fine sea salt'],
    ...(withEgg?[[eggs[egg][0],'2 large|fresh British Lion eggs',...(egg==='poached'?['1 litre|water for poaching']:[])]]:[]),
    ['To finish',2*ml+' ml|prepared chicken stock from above',season+' tsp|Thai light soy sauce',2*ginger+' g|young ginger, or half as much mature ginger','3|spring onions',garlicTotal+' tsp|prepared garlic oil',garlicTotal+' tsp|prepared crispy garlic','To taste|white pepper and fine sea salt']
  ]
  const finish={
    none:'Keep the broth clear and serve as soon as the rice is warm.',
    poached:'Set a drained poached egg just off-centre in each bowl.',
    jammy:'Nestle two egg halves, jammy yolks upwards, into each bowl.',
    ribbons:'Lift the ribbons gently with the ladle to share them evenly.',
    onsen:'Crack each egg into a small cup and slide it gently onto the rice.'
  }
  return {
    title:'Khao Tom Moo',heading:'Khao Tom <i>Moo</i>',
    category:'A Night in Bangkok · Thai · ข้าวต้มหมู',
    intro:'Whole grains of jasmine rice in a pale, ginger-scented breakfast broth, with delicate morsels of pork, golden garlic and young ginger. Best served on a shaded terrace overlooking the Chao Phraya.',
    comment:'I have always considered the principal disadvantage of a particularly good hotel breakfast to be the requirement that one be awake at the time it is served. I have now resolved this issue.',
    texture:'Brothy rice soup · Whole jasmine grains, pork & ginger',
    alt:'A spoonful of whole jasmine rice in Thai pork and ginger broth',
    duration:'About 3¼ hours',clockTimes:true,groups,controls,
    equipment:'Stockpot, muslin, sieve, lidded rice pan, soup saucepan, small frying pan, mortar and pestle, grater, mixing bowl and probe thermometer.'+(onsen?' A temperature-controlled water bath.':egg==='poached'?' A separate saucepan, two ramekins and a slotted spoon.':egg==='jammy'?' A small saucepan and ice bath.':''),
    note:`${name} · ${eggs[egg][0]}. Allow about 35 minutes of active preparation. With broth and chicken fat ready, skip the stock steps and allow ${onsen?'45–50 minutes plus time to heat the water bath':'30–35 minutes'}. The breakfast clock starts again at zero.`,
    extra:`<details class="bread-notes"><summary>Target specification</summary><dl><dt>Broth clarity</dt><dd>${egg==='ribbons'?'Soft ribbons':'10/10'}</dd><dt>Chicken richness</dt><dd>8/10</dd><dt>Natural sweetness</dt><dd>5/10</dd><dt>Ginger fragrance</dt><dd>7/10</dd><dt>Garlic intensity</dt><dd>5/10</dd><dt>Rice tenderness</dt><dd>10/10</dd><dt>Individual grain integrity</dt><dd>10/10</dd><dt>Ease of consumption</dt><dd>10/10</dd><dt>Spice</dt><dd>1/10</dd><dt>Probability of returning to bed afterwards</dt><dd>8/10</dd></dl></details>
      <details class="bread-notes"><summary>The complete hotel breakfast</summary><p>A pot of jasmine silver needle tea, freshly squeezed Thai mandarin juice, ripe Nam Dok Mai mango and two freshly fried pa thong ko with condensed milk. An iced white chocolate matcha latte should the morning require additional intervention.</p></details>`,
    phases:{'Stock · 00:00':'The breakfast broth','Breakfast · 00:00':'Hom Mali rice & moo sap','Breakfast · 00:20':'The final simmer'},
    recipe:[
      ['Stock · 00:00','Blanch the bones',[
        'Cover the carcasses, wings and pork neck bones with cold water. Bring to a rolling boil for <b>5 minutes</b>. Drain, discard the water and clean the stockpot.'
      ]],
      ['Stock · 00:15','Extract gently',[
        'Return the bones with 4.5 litres fresh filtered water. Bring slowly to a bare simmer. Skim carefully and keep the surface almost still for <b>90 minutes</b>.'
      ]],
      ['Stock · 01:45','Perfume the broth',[
        'Cut 40 g ginger into thick coins and bruise them with the flat of a knife. Add with the onion, daikon, garlic, spring onion whites and lightly cracked peppercorns. Leave the aromatics uncharred for a pale broth.',
        'Simmer for another <b>hour</b>. Add the rock sugar and salt for the final 15 minutes.'
      ]],
      ['Stock · 02:45','Strain and portion',[
        'Remove the solids and strain through damp muslin without pressing. Reserve 2 tbsp chicken fat for the garlic. Adjust the stock to 3 litres by reducing gently or adding boiling water.',
        `Reserve <b>${ml*2} ml</b> for the soup. Chill a separate ${cold} ml quickly in a small bowl over ice for the pork. Cool the remaining ${3000-2*ml-cold} ml in shallow containers and refrigerate or freeze within two hours.`
      ]],
      ...(onsen?[['15 min before rice prep','Start the onsen eggs',[
        'Preheat a temperature-controlled water bath to <b>65°C</b>. Lower both large eggs in their shells into the bath. Maintain 65°C for <b>45 minutes</b>. Set a timer and start the rice after 15 minutes.',
        'Lift out just before serving. The whites should quiver and the yolks should be custard-soft.'
      ]]]:[]),
      ['Breakfast · 00:00','Rinse the rice',[
        `Rinse <b>${2*rice} g jasmine rice</b> gently in three changes of cold water. Drain in a sieve for <b>10 minutes</b>. Meanwhile, season the pork.`
      ]],
      ['Breakfast · 00:02','Season the moo sap',[
        `Grate fresh ginger and squeeze through a fine sieve to extract ${juice} tsp juice. Pound the garlic and white pepper for the pork to a smooth paste. Mix with <b>${2*pork} g pork</b>, the ginger juice, ${soy} tsp soy, sugar and sesame oil.`,
        `Gently mix in the cornflour${withEgg?' and '+white+' beaten egg white':''}, then ${cold} ml ice-cold broth. Stop as soon as it comes together. Cover and chill for <b>20 minutes</b>.`
      ],'The idea is for the pork to yield to the spoon. A vigorous workout here will make it springy.'],
      ['Breakfast · 00:10','Keep the grains whole',[
        `Bring the drained rice and <b>${water} ml filtered water</b> to a gentle simmer. Cover tightly and cook on the lowest heat for <b>12 minutes</b>.`,
        'Remove from the heat. Rest covered for <b>10 minutes</b>, then fluff gently. Continue with the garlic while the rice cooks.'
      ]],
      ['Breakfast · 00:12','Make the golden garlic',[
        'Put six finely chopped garlic cloves in a cold pan with the chicken fat and rapeseed oil. Cook over low heat for <b>5–8 minutes</b>, stirring regularly.',
        'Strain through a metal sieve into a heatproof bowl as soon as the garlic turns pale gold. Spread on kitchen paper and salt lightly. Keep the oil separate.'
      ]],
      ['Breakfast · 00:20','Prepare the ginger and spring onions',[
        `Cut <b>${2*ginger} g young ginger</b> into exceptionally fine matchsticks. If using mature ginger, use ${ginger} g. Soak in iced water for 5 minutes, then drain.`,
        'Cut the spring onion whites into paper-thin rounds and the greens into fine diagonal ribbons. Warm two deep porcelain bowls.'
      ]],
      ['Breakfast · 00:23','Season the soup',[
        `Bring <b>${2*ml} ml breakfast broth</b> to a gentle simmer. Add the sliced whites and ${season.split('–')[0]} tsp light soy. Simmer for 2 minutes.`,
        `Once the pork has chilled for 20 minutes, use two teaspoons to divide it into <b>${pieces} small, irregular morsels</b>. Leave the edges loose to catch little pockets of broth.`
      ]],
      ...(egg==='jammy'?[['Breakfast · 00:25','Cook the six-and-a-half-minute eggs',[
        'Lower the two fridge-cold eggs into boiling water in a separate pan. Set a timer for <b>6 minutes 30 seconds</b> and start the pork while they cook. Cool in iced water briefly, then peel and halve lengthways.'
      ]]]:[]),
      ['Breakfast · 00:26','Poach the pork',[
        'Slip the pork pieces into the gently simmering broth. Leave undisturbed for 1 minute, skim away any foam and cook for another <b>5–7 minutes</b>. Check the largest piece reaches <b>75°C for 30 seconds</b>. Continue cooking if needed.'
      ]],
      ...(egg==='poached'?[['Breakfast · 00:29','Poach the eggs separately',[
        'Bring a litre of water to a gentle simmer in a separate saucepan. Crack each egg into a fine sieve over a bowl, drain off the watery white and transfer gently to its own ramekin.',
        'Hold the water at <b>85–90°C</b>. Slide in the eggs and poach for <b>3–4 minutes</b>, until the whites set around liquid yolks. Lift out with a slotted spoon and drain briefly.'
      ],'No vinegar. I’ve gone to some lengths to keep the broth clear, which rather explains the second saucepan.']]:[]),
      ...(egg==='ribbons'?[['Before the rice','Make the egg ribbons',[
        'Lightly beat both eggs in a jug. Once the pork is cooked, stir the simmering broth slowly in one direction. Drizzle the eggs in a thin stream around the pan.',
        'Leave undisturbed for 30 seconds, then gently separate the strands and simmer until fully set.'
      ]]]:[]),
      ['Last 90 seconds','Introduce the rice',[
        'Once the pork is cooked and the rice has rested, fold the fluffed grains gently into the broth. Simmer for just <b>60–90 seconds</b>. Taste and adjust with the remaining soy and a little salt if needed.'
      ],'If you’re waiting for someone to come down to breakfast, keep the rice and broth separate until you hear footsteps.'],
      ['Serve immediately','Finish each bowl',[
        'Divide the pork, rice and broth between the warm bowls. '+finish[egg],
        `Add a small mound of ginger, <b>${oil} tsp garlic oil and ${oil} tsp crispy garlic</b> per person. Finish with the spring onion greens and a fine dusting of white pepper.`
      ],egg==='poached'?'I’d leave the yolk intact until halfway through breakfast. You can then enjoy the second half as something considerably more indulgent.':'']
    ]
  }
})()
