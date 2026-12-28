const gaengJued = (() => {
  // Bowl quantities are per person. The broth and fried garlic are batch recipes.
  const bowls={
    breakfast:['The Hotel Breakfast',400,6,10,50,'½','Minimal'],
    house:['House Special',500,12,20,100,'1','Delicate'],
    midnight:['The Midnight Bowl',600,15,35,100,'2','Generous']
  }
  const requested=new URLSearchParams(location.search).get('style')
  const style=Object.hasOwn(bowls,requested)?requested:'house'
  const [name,ml,balls,g,tofu,tsp,pepper]=bowls[style]
  const [pork,clove,white,soy,half,starch,egg,water,season]={
    breakfast:[100,'½','⅛','1','¼','½','1½ tsp','1','1½–2½'],
    house:[200,'1','¼','2','½','1','1 tbsp','2','2–3'],
    midnight:[250,'1¼','⅓','2½','⅝','1¼','1¼ tbsp','2½','2½–3½']
  }[style]
  const options=Object.entries(bowls).map(([id,[label,b,m,n,t,a,p]])=>
    `<a href="?recipe=gaeng-jued&style=${id}#ingredients" data-bowl="${id}" ${style===id?'aria-current="true"':''}><b>${label}</b><span>${b} ml broth · ${m} meatballs · ${n} g dry noodles · ${t} g egg tofu<br>${a} tsp each of garlic oil and crisp garlic · ${p.toLowerCase()} white pepper</span></a>`
  ).join('')
  return {
    title:'Gaeng Jued Woon Sen',heading:'Gaeng Jued <i>Woon Sen</i>',
    category:'A Night in Bangkok · Thai · แกงจืดวุ้นเส้น',
    intro:'Golden chicken and pork broth, miniature pork meatballs, glass noodles and silky egg tofu. A little daikon sweetens the broth and a spoonful of fried garlic perfumes the whole bowl.',
    comment:'I have quite strong views on the maximum distance a noodle should be permitted to travel beyond the confines of my spoon.',
    texture:'Clear broth · Glass noodles, egg tofu & pork',
    alt:'Clear glass noodle soup with egg tofu, pork meatballs and Chinese cabbage',
    duration:'3–3½ hours',
    equipment:'Large stockpot, slotted spoon, fine sieve, damp muslin, measuring jug, pestle and mortar, mixing bowl, kitchen scissors, small frying pan, heatproof bowl, soup saucepan and probe thermometer.',
    controls:'<div class="blends"><h3>Choose your bowl</h3><p>Per person · The checklist below serves two.</p>'+options+'</div>',
    note:`${name} · Allow around 40 minutes of hands-on work. Start the meatballs during the final simmer. With broth and chicken fat ready, jump to the meatballs and allow around 45 minutes, preparing the garlic and vegetables while the pork chills. The clock restarts for each stage.`,
    clockTimes:true,
    extra:`<details class="bread-notes"><summary>Target specification</summary><dl><dt>Broth clarity</dt><dd>10/10</dd><dt>Savoury depth</dt><dd>8/10</dd><dt>Natural sweetness</dt><dd>5/10</dd><dt>Garlic intensity</dt><dd>5/10</dd><dt>Tenderness</dt><dd>10/10</dd><dt>Spice</dt><dd>1/10</dd><dt>Ease of consumption</dt><dd>10/10</dd><dt>Utensils required</dt><dd>1</dd><dt>Bones encountered</dt><dd>0</dd></dl></details>`,
    groups:[
      ['Clear chicken stock with pork · 3 litres','1 kg|chicken carcasses','500 g|chicken wings','500 g|pork neck bones','4 litres|cold filtered water, plus extra for blanching','300 g|daikon, peeled and cut into thick rounds','1 medium|white onion, peeled and halved','6 cloves|garlic, lightly crushed','25 g|fresh ginger, thickly sliced','4|spring onions, white parts only','1½ tsp|white peppercorns, lightly cracked','10 g|yellow rock sugar','1 tsp|fine sea salt'],
      ['Tiny pork meatballs · '+balls*2,pork+' g|finely minced pork shoulder, 15–20% fat',clove+' clove|garlic, finely grated',white+' tsp|freshly ground white pepper',soy+' tsp|Thai light soy sauce',half+' tsp|caster sugar',half+' tsp|toasted sesame oil',starch+' tsp|cornflour',egg+'|beaten egg white',water+' tbsp|ice-cold water'],
      ['Golden garlic & chicken oil','6 cloves|garlic, very finely chopped','2 tbsp|rendered chicken fat from the broth','2 tbsp|neutral rapeseed oil','Small pinch|fine sea salt'],
      ['The soup',ml*2+' ml|prepared chicken stock with pork from above',season+' tsp|Thai light soy sauce, to taste','½ tsp|rock sugar, optional','To taste|fine sea salt','To taste|white pepper for the broth and to finish',g*2+' g|dried mung bean glass noodles','150 g|Chinese leaf cabbage',tofu*2+' g|egg tofu, weighed without the packaging','60 g|peeled daikon, sliced paper-thin','2|spring onions'],
      ['From the garlic pan',(tsp==='½'?1:2*tsp)+' tsp|golden garlic oil',(tsp==='½'?1:2*tsp)+' tsp|crispy garlic']
    ],
    phases:{'Stock · 00:00':'The clear broth','Prep · 00:00':'Tiny meatballs & golden garlic','Soup · 00:00':'The final simmer'},
    recipe:[
      ['Stock · 00:00','Blanch the bones',[
        'Cover the chicken carcasses, wings and pork bones with cold water. Bring to a rolling boil for <b>5 minutes</b>. Drain, discard the water and clean the pot. Lift away any clinging scum.'
      ]],
      ['Stock · 00:15','Keep the surface still',[
        'Return the bones to the pot with <b>4 litres fresh filtered water</b>. Bring slowly towards a simmer, skimming carefully for the first 20 minutes.',
        'Once clear, lower the heat until only the occasional bubble breaks the surface. Hold there for <b>1 hour</b>. Skim off and reserve two tablespoons of clear chicken fat for the garlic.'
      ]],
      ['Stock · 01:35','Sweeten with daikon',[
        'Add the thick daikon rounds, onion, crushed garlic, sliced ginger, spring onion whites and cracked peppercorns. Simmer very gently for <b>75–90 minutes</b>. Avoid stirring.',
        'Start the meatballs and garlic about 30 minutes before the stock is ready. Add 10 g rock sugar and 1 tsp salt for the final 15 minutes of simmering.'
      ]],
      ['Stock · 02:50','Strain by gravity',[
        'Lift out the solids. Pour the broth through a fine sieve lined with damp muslin without pressing. Skim off excess fat. Reduce gently or top up with boiling water to <b>3 litres</b>.',
        `Measure <b>${ml*2} ml</b> into the soup pan. Keep a little extra hot for the noodles. Cool the remaining ${3000-ml*2} ml, less any top-up, quickly in shallow containers. Refrigerate or freeze within two hours, in 500 ml portions plus any remainder.`
      ],'The bones have now fulfilled their contractual obligations and may be dismissed.'],
      ['Prep · 00:00','Make the aromatic paste',[
        'Pound the garlic and white pepper for the meatballs to a smooth paste. Work into the minced pork with the measured soy sauce, caster sugar and sesame oil.',
        'Add the cornflour and beaten egg white. Stir in one direction with chopsticks for <b>90 seconds</b>, gradually beating in the iced water until cohesive and slightly sticky. Cover and refrigerate for <b>20–30 minutes</b>.'
      ]],
      ['Prep · 00:05','Fry the garlic',[
        'Start the six finely chopped garlic cloves, rendered fat and rapeseed oil together in a cold pan. Cook on low for <b>5–8 minutes</b>, stirring frequently.',
        'As soon as the garlic is pale gold, strain into a heatproof bowl. Spread the garlic over kitchen paper and salt lightly. Keep the fragrant oil and crisp garlic separate.'
      ],'The garlic will continue to darken in the sieve. Exercise restraint.'],
      ['Prep · 00:13','Prepare everything for a spoon',[
        `Soak <b>${g*2} g glass noodles</b> in room-temperature water for 10–15 minutes. Drain and snip into <b>4–5 cm lengths</b>.`,
        'Slice the pale cabbage stems thinly across the grain. Cut the leaves into small pieces. Slice the spring onion greens finely and cut the 60 g daikon into paper-thin half-moons.',
        `Cut the egg tofu tubes across the middle and slide the halves onto a board. Weigh out <b>${tofu*2} g</b> and slice gently into 1.5 cm rounds. Set aside until the very end.`
      ]],
      ['Prep · 00:22','Shape the pork',[
        `Use two damp teaspoons to divide the chilled mixture into <b>${balls*2} miniature meatballs</b>, roughly 10 g each. Keep chilled until the broth is simmering.`
      ]],
      ['Soup · 00:00','Season the broth',[
        `Bring the <b>${ml*2} ml strained broth</b> to a gentle simmer. Start with ${season.split('–')[0]} tsp soy sauce, the thin daikon slices and a little white pepper. Simmer for <b>5 minutes</b>.`,
        'Taste for the sweetness of the daikon before deciding whether you need the optional rock sugar.'
      ]],
      ['Soup · 00:05','Poach the meatballs',[
        'Lower the meatballs into the barely bubbling broth. Leave undisturbed for 2 minutes. Skim off any foam and cook for another <b>5–7 minutes</b>.',
        'Check that the largest meatball reaches <b>75°C for 30 seconds</b> at its centre. Give it longer if needed. Lift the cooked meatballs into two warm bowls and cover while the cabbage softens.'
      ]],
      ['Soup · 00:14','Soften the cabbage',[
        'Give the stems <b>3 minutes</b> in the broth. Add the leaves for a further 2 minutes, then simmer the drained noodles for about 2 minutes until tender and transparent. Add a splash of hot broth if needed.'
      ]],
      ['Soup · 00:21','Slip in the egg tofu',[
        'Slide in the rounds and heat gently for <b>2 minutes</b>. Swirl the pan by its handle to keep them intact. Taste and adjust the soy, sugar and salt.'
      ]],
      ['Soup · 00:23','Serve in warm bowls',[
        `Allow <b>${balls} meatballs and ${tofu} g egg tofu per person</b>. Divide the cabbage and noodles between the bowls, ease in the tofu and ladle over the clear broth.`,
        `Finish each bowl with <b>${tsp} tsp garlic oil and ${tsp} tsp crispy garlic</b>, spring onion greens and a ${pepper.toLowerCase()} dusting of white pepper. Serve immediately with a deep porcelain soup spoon.`
      ]]
    ]
  }
})()
