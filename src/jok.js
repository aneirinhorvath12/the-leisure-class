const jok = (() => {
  const textures={
    bangkok:['Bangkok breakfast','Silky and gently flowing',900],
    hotel:['The hotel buffet','Thick, smooth and creamy',750],
    light:['A little more broth','A lighter, looser spoonful',1100]
  }
  // Portions per guest, followed by seasoning quantities for the whole pork mixture.
  const sizes={
    purist:['The Purist',8,0,'½',0,0,147,'⅔','⅙','1⅓','⅓','2 tsp','1⅓'],
    house:['House Special',12,1,'1',3,30,220,'1','¼','2','½','1 tbsp','2'],
    suite:['The Presidential Suite',16,2,'2',5,50,293,'1⅓','⅓','2⅔','⅔','4 tsp','2⅔']
  }
  const eggs={
    onsen:['Japanese onsen-style','Custard-soft · 65°C water bath for 45 minutes'],
    poached:['Soft-poached','A delicate white and a liquid centre'],
    jammy:['Six-and-a-half-minute egg','Jammy yolks, served in halves'],
    ribbons:['Egg ribbons','Fine golden threads through the rice'],
    none:['No egg','Omit the egg white in the pork too']
  }
  const q=new URLSearchParams(location.search)
  const pick=(k,o,d)=>Object.hasOwn(o,q.get(k))?q.get(k):d
  const texture=pick('texture',textures,'bangkok'),size=pick('size',sizes,'house')
  const bread=size!=='purist',egg=bread?pick('egg',eggs,'onsen'):'none'
  const [name,balls,count,oil,sticks,milk,pork,garlic,pepper,soy,sugar,white,ice]=sizes[size]
  const n=egg==='none'?0:2*count,base=textures[texture][2],total=base+450
  const choices=(key,title,data,describe)=>'<div class="blends" id="pick-'+key+'"><h3>'+title+'</h3>'+
    Object.entries(data).map(([id,v])=>{
      const next={texture,size,egg,[key]:id}
      if(next.size==='purist')next.egg='none'
      else if(size==='purist')next.egg='onsen'
      return '<a href="?recipe=jok&texture='+next.texture+'&size='+next.size+'&egg='+next.egg+'#pick-'+key+'" '+(id===({texture,size,egg})[key]?'aria-current="true"':'')+'><b>'+v[0]+'</b><span>'+describe(v)+'</span></a>'
    }).join('')+'</div>'
  const controls='<p data-jok="'+[texture,size,egg].join('-')+'">Choose a texture for the pot and accompaniments per person. The checklist serves two.</p>'+
    choices('texture','Choose your consistency',textures,([,desc,b])=>desc+' · '+(b+450)+' ml liquid per 120 g rice')+
    choices('size','Accompaniments per person',sizes,([,b,e,g,s,m])=>b+' pork balls · '+g+' tsp each of garlic oil and crisp garlic<br>'+(s?(egg==='none'&&bread?'No egg':e+' egg'+(e>1?'s':''))+' · '+s+' pa thong ko · '+m+' g condensed milk':'No egg or fried dough'))+
    (bread?choices('egg','Choose your egg',eggs,([,desc])=>desc):'<p>The Purist comes without egg. Choose the House Special or Presidential Suite for the egg options.</p>')
  const groups=[
    ...(bread?[['Pa thong ko · 12 paired sticks','250 g|plain flour','25 g|cornflour','5 g|baking powder','1 g|bicarbonate of soda','2 g|instant dried yeast','12 g|caster sugar','5 g|fine sea salt','175 ml|water','15 ml|rapeseed oil, plus a little for folding','As needed|rapeseed oil for deep-frying']]:[]),
    ['Chicken & pork broth · 3 litres','1 kg|chicken carcasses','750 g|chicken wings','750 g|pork neck bones','4.5 litres|cold filtered water, plus water for blanching','250 g|daikon, peeled and thickly sliced','1 large|white onion, halved','6 cloves|garlic, crushed','35 g|ginger, sliced','5|spring onion whites','2|dried shiitake mushrooms','1½ tsp|cracked white peppercorns','10 g|yellow rock sugar','1 tsp|fine sea salt'],
    ['Jok · '+total+' ml liquid including the poaching broth','120 g|broken Hom Mali jasmine rice',base+' ml|chicken stock with pork from above','200 ml|water','250 ml|additional stock for poaching, returned to the rice','Up to 150 ml|extra hot stock to loosen','2–3 tsp|Thai light soy sauce'],
    ['Moo deng · '+2*balls+' tender meatballs',pork+' g|finely minced pork shoulder, about 15% fat',garlic+' small clove|garlic',pepper+' tsp|ground white pepper',soy+' tsp|Thai light soy sauce',garlic+' tsp|freshly squeezed ginger juice',sugar+' tsp|caster sugar',garlic+' tsp|tapioca starch',...(n?[white+'|beaten egg white, separate from the topping eggs']:[]),ice+' tbsp|crushed ice',sugar+' tsp|toasted sesame oil'],
    ['Golden garlic oil','6 cloves|garlic, finely chopped','2 tbsp|chicken fat skimmed from the broth','2 tbsp|neutral rapeseed oil','Pinch|fine sea salt'],
    ['At the table',...(n?[n+' large|fresh British Lion eggs · '+eggs[egg][0]]:[]),'20 g|young ginger','3|spring onion greens','To taste|white pepper and fine sea salt',...(bread?[2*milk+' g|sweetened condensed milk for dipping']:[])]
  ]
  return {
    title:'Jok Moo',heading:'Jok <i>Moo</i>',category:'A Night in Bangkok · Thai · โจ๊กหมู',
    intro:'Silky Thai rice congee with delicate pork meatballs, golden garlic and young ginger'+(n?', '+eggs[egg][0].toLowerCase()+(egg==='ribbons'?'':egg==='jammy'?'s':' eggs'):'')+(bread?' and freshly fried pa thong ko.':'.'),
    comment:'I have never been particularly enthusiastic about porridge. Having subsequently discovered that it can be made with pork, accompanied by deep-fried bread and served with condensed milk, I am prepared to reconsider my position.',
    alt:'Jasmine rice congee with pork meatballs, ginger and a halved jammy egg',
    texture:'Silky congee · Broken jasmine rice, pork & young ginger',
    duration:bread?'4–5 hours + overnight':'4–5 hours',clockTimes:true,groups,controls,
    equipment:'Stockpot, fine sieve, heavy saucepan, whisk, mortar and pestle, small frying pan, mixing bowl, two teaspoons and a probe thermometer.'+(bread?' Deep fryer, rolling pin, chopstick and wire rack.':'')+(egg==='onsen'?' Temperature-controlled water bath.':egg==='poached'||egg==='jammy'?' Separate saucepan and slotted spoon.':''),
    note:name+' · '+textures[texture][0]+' · '+eggs[egg][0]+'. '+(bread?'Allow 75–90 minutes of hands-on work across two days. With dough and broth ready, allow 1½–2 hours including warming the dough.':'Allow about 45 minutes of hands-on work or 75–90 minutes total with broth ready.'),
    extra:'<details class="bread-notes"><summary>Target specification</summary><dl>'+Object.entries({'Silkiness':10,'Savoury depth':9,'Creaminess':10,'Pork tenderness':10,'Ginger fragrance':6,'Garlic intensity':6,...(bread?{'Pa thong ko crispness':10}:{}),'Individual grain integrity':0,'Spice':1,'Breakfast-induced contentment':11}).map(([k,v])=>'<dt>'+k+'</dt><dd>'+v+'/10</dd>').join('')+'</dl></details>',
    phases:{'Night before':'Pa thong ko','Stock · 00:00':'The breakfast broth','Breakfast · 00:00':'The rice & moo deng','Final 15 minutes':'To the table'},
    recipe:[
      ...(bread?[['Night before','Fold the dough',[
        'Sift together the flour, cornflour, baking powder and bicarbonate of soda. Stir in the yeast, sugar and salt. Add the water and oil and mix just until no dry flour remains.',
        'Cover for 20 minutes. With lightly oiled hands, stretch one edge up and fold it over the centre. Turn the bowl a quarter turn and repeat until you have made four folds. Rest another 20 minutes and repeat all four folds.',
        'Transfer to a lightly oiled container, cover and refrigerate for <b>8–12 hours</b>.'
      ]]]:[]),
      ['Stock · 00:00','Blanch the bones',[
        'Cover the carcasses, wings and pork bones with cold water. Bring to the boil, boil for 8 minutes and drain. Rinse the bones and clean the pot.'
      ]],
      ['Once blanched','Build the broth',[
        'Return the bones to the pot with 4.5 litres of fresh filtered water. Bring to a bare simmer and cook for 2 hours, skimming frequently for the first 20 minutes. Save 2 tbsp of clear chicken fat for the garlic.',
        'Add the daikon, onion, garlic, ginger, spring onion whites, shiitake and peppercorns. Simmer for another hour, adding the rock sugar and salt for the final 15 minutes.'+(bread?' Take the dough out of the fridge 15 minutes after the vegetables go in. Keep it covered at room temperature for 90–120 minutes before frying.':''),
        'Strain finely, discarding all bones and solids. Reduce or top up with water to make 3 litres. Set aside '+(base+400)+' ml for breakfast including the spare stock. Cool the rest promptly in shallow containers and freeze.'
      ]],
      ['Breakfast · 00:00','Let the rice collapse',[
        'If starting with whole jasmine rice, pulse briefly to break each grain into three or four pieces. Stop before it turns to flour. Rinse briefly and drain.',
        'Bring <b>'+base+' ml stock and 200 ml water</b> to a simmer. Stir in the rice. Keep the lid ajar and simmer gently for 50–70 minutes, scraping across the base every 5 minutes, more frequently as it thickens. Keep the 250 ml poaching stock separate for now.'
      ],'For khao tom I would go to considerable lengths to preserve each individual grain. Here I would like absolutely no evidence of one.'],
      ['While the rice simmers','Make the moo deng',[
        'Pound the garlic and white pepper to a paste. Work into the cold pork with the measured soy sauce, ginger juice, sugar, tapioca starch'+(n?', egg white':'')+' and sesame oil.',
        'Beat firmly in one direction for 2 minutes, adding the crushed ice a little at a time until the mixture is glossy and sticky. Cover and chill for 25 minutes. Use two damp teaspoons to shape <b>'+2*balls+' little balls</b> of roughly 11–12 g each.'
      ]],
      ...(egg==='onsen'?[['45 minutes before serving','The onsen eggs',[
        'Preheat a water bath to <b>65°C</b>. Lower in '+n+' large eggs in their shells and maintain that temperature for 45 minutes. Lift out and crack each into a small cup just before serving.'
      ]]]:[]),
      ['While the pork chills','Catch the garlic at pale gold',[
        'Start the chopped garlic, chicken fat and rapeseed oil together in a cold frying pan. Fry gently over low heat for 5–8 minutes, stirring constantly towards the end.',
        'Strain as soon as the garlic is pale gold. Save the fragrant oil separately. Spread the garlic out and salt very lightly. It will darken and crisp as it cools.',
        'Cut the young ginger into hair-fine matchsticks. Soak in iced water for 5 minutes and drain. Slice the spring onion greens finely.'
      ]],
      ['Once chilled','Poach the pork',[
        'Bring 250 ml of reserved stock to a gentle simmer in a small pan. Poach the meatballs in batches for 7–10 minutes, topping up with water as needed. Check the largest in each batch reaches <b>75°C for 30 seconds</b> at the centre.',
        'Lift the meatballs out and cover. Strain the poaching liquid and top it back up to 250 ml with hot water.'
      ]],
      ['Final 15 minutes','Find the right ribbon',[
        'When the grains yield completely, whisk the rice for 60–90 seconds. For an especially smooth finish, press a third through a fine sieve and fold it back in.',
        'Whisk in the 250 ml hot poaching broth a ladle at a time. '+({bangkok:'Look for a broad, silky ribbon that settles gently into the surface.',hotel:'Aim for a thick creamy fold that holds its shape for a moment.',light:'It should run readily from the spoon, with the rice suspended throughout.'})[texture]+' Loosen with up to 150 ml extra hot stock as needed.',
        'Add 2 tsp light soy, taste and add up to another teaspoon and a little salt if needed. Return the pork, heat through and keep hot over the lowest heat, stirring often.'
      ]],
      ...(bread?[['Just before serving','Fry the pa thong ko',[
        'Heat rapeseed oil in a deep fryer to <b>185–190°C</b>. Gently roll the rested dough to a 48 × 12 cm rectangle about 7–8 mm thick. Cut lengthways into two strips, then across each strip at 4 cm intervals to give 24 pieces.',
        'Run a damp finger along the middle of 12 pieces. Lay the others on top and press a chopstick firmly along the damp line to join each pair. Stretch each gently just before frying.',
        'Fry in small batches for 2–3 minutes, turning frequently until puffed and golden. Split the first to check it is cooked through. Drain on a wire rack. Allow '+sticks+' paired sticks per person and bring the extras to the table.'
      ]]]:[]),
      ...(egg==='jammy'?[['Allow 10 minutes','Jammy eggs',[
        'Lower '+n+' eggs into boiling water and cook for 6½ minutes. Transfer to iced water for 3 minutes, peel and halve lengthways.'
      ]]]:egg==='poached'?[['Last 3–4 minutes','Soft-poach the eggs',[
        'Crack '+n+' eggs into separate cups. Slip gently into barely simmering water. Poach for 3–4 minutes until the whites are set and the yolks still give. Lift out and drain.'
      ]]]:egg==='ribbons'?[['Last minute','Draw the ribbons',[
        'Lightly beat '+n+' eggs. Bring the congee to a gentle simmer, stir slowly in one direction and pour in a fine stream. Wait 30 seconds, then gently separate the ribbons and simmer until set.'
      ]]]:[]),
      ['Serve immediately','Breakfast is served',[
        'Ladle into warm bowls, giving each person <b>'+balls+' pork balls</b>. '+({onsen:'Slide '+count+' custard-soft egg'+(count>1?'s':'')+' into the centre of each.',jammy:'Arrange '+2*count+' egg halves per bowl, yolks upwards.',poached:'Set '+count+' poached egg'+(count>1?'s':'')+' in the centre of each bowl.',ribbons:'Divide the egg ribbons evenly.',none:''})[egg],
        'Finish each with young ginger, spring onions, white pepper, <b>'+oil+' tsp garlic oil and '+oil+' tsp crispy garlic</b>.'+(bread?' Serve the hot pa thong ko in a linen-lined basket with '+milk+' g of condensed milk per person in separate little dipping bowls.':'')
      ],bread?'The condensed milk is for the dough sticks. I feel it prudent to establish this before anyone takes liberties.':'']
    ]
  }
})()
