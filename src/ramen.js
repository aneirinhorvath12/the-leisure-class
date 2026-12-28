const t22 = (() => {
  // Portions per bowl. The stockpot always makes 3.6 litres.
  const versions = {
    inspired: ['T22 inspired',400,130,80,0,0,15,1],
    deluxe: ['T22 Deluxe',450,150,80,80,100,20,3],
    extras: ['Aneirin has ordered extras',550,200,120,120,150,35,4]
  }
  const requested = new URLSearchParams(location.search).get('style')
  const style = Object.hasOwn(versions,requested)?requested:'deluxe'
  const [name,broth,noodles,pulled,duck,karaage,skin,halves] = versions[style]
  const big=style==='extras'
  const flour=big?305:style==='deluxe'?230:200
  const salt=Math.round(flour/10)/10
  const tare=big?'37–43':duck?'30–35':'27–31'
  const oil=big?15:duck?12:11
  const spare=3600-2*broth
  const choices=Object.entries(versions).map(([id,[label,b,n,p,d,k,s,h]])=>
    `<a href="?recipe=t22-deluxe&amp;style=${id}#ingredients" ${style===id?'aria-current="true"':''}><b>${label}</b><span>${b} ml broth · ${n} g noodles · ${h===1?'½ egg':h===3?'1½ eggs':'2 eggs'}<br>${p} g pulled chicken · ${s} g scratchings${d?'<br>'+d+' g duck · '+k+' g karaage':''}</span></a>`
  ).join('')
  return {
    title:'The T22 Deluxe',heading:'The <i>T22 Deluxe</i>',
    category:'The Ramen Bar · Chicken shoyu ramen',
    source:'https://bonedaddies.com/menus/',credit:'Inspired by Bone Daddies, London ↗',
    duration:'About 26 hours',yieldLabel:'2 generous bowls',
    intro:'A golden chicken broth, homemade springy noodles, pulled chicken and a scattering of crisp chicken skin. My usual order adds five-spice duck, double-fried karaage and three soy egg halves per bowl. Hold the nori.',
    comment:'I have always been exceptionally fond of the T22 at Bone Daddies, although ordering it to my precise specifications has historically involved a conversation of some considerable length. In the interests of efficiency, I have decided to open my own ramen bar.',
    alt:'The Deluxe bowl with crisp duck, chicken karaage, spring onions and jammy soy egg halves',
    equipment:'12-litre stockpot, fine sieve, shallow containers, scales precise to 0.1 g, rolling pin, pasta machine, two trays, parchment, rack, saucepans, frying pan, probe thermometer, '+(duck?'deep fryer or heavy saucepan and slotted spoon, ':'')+'two '+(big?'2':'1.5')+'-litre ramen bowls.',
    note:'A two-day plan for lunch shortly after 1 pm. Allow about 3½–4 hours of hands-on work. The shopping list covers two diners and includes batch quantities. Weigh the toppings after cooking. Let the thermometer set the pace and cook the noodles last.',
    clockTimes:true,
    controls:'<div class="blends"><h3>Choose your bowl</h3>'+choices+'</div>',
    extra:`<details class="bread-notes"><summary>Per bowl · ${name}</summary><dl>
      <dt>Shoyu tare</dt><dd>${tare} ml</dd><dt>Negi oil</dt><dd>${oil} ml</dd><dt>Chicken broth</dt><dd>${broth} ml</dd>
      <dt>Fresh noodles</dt><dd>${noodles} g</dd><dt>Pulled chicken</dt><dd>${pulled} g</dd>
      ${duck?'<dt>Crispy duck</dt><dd>'+duck+' g</dd><dt>Karaage</dt><dd>'+karaage+' g</dd>':''}
      <dt>Chicken scratchings</dt><dd>${skin} g</dd><dt>Soy egg halves</dt><dd>${halves}</dd>
      <dt>Glazed shiitake</dt><dd>40 g</dd><dt>Beansprouts</dt><dd>30 g</dd><dt>White onion</dt><dd>15 g</dd><dt>Spring onions</dt><dd>2</dd><dt>Nori</dt><dd>0 g</dd></dl></details>
      <details class="bread-notes"><summary>Target specification · Deluxe</summary><dl><dt>Broth depth</dt><dd>10/10</dd><dt>Umami</dt><dd>10/10</dd><dt>Noodle elasticity</dt><dd>9/10</dd><dt>Duck skin crispness</dt><dd>10/10</dd><dt>Chicken crispness</dt><dd>10/10</dd><dt>Egg yolk</dt><dd>Jammy</dd><dt>Spice</dt><dd>2/10</dd><dt>Bones served</dt><dd>0</dd><dt>Chance of needing a larger bowl</dt><dd>95%</dd></dl></details>`,
    groups:[
      ['Tori broth · 3.6 litres','2 kg|chicken carcasses, cut up','1 kg|chicken wings','750 g|cleaned chicken feet','6 litres|cold filtered water, plus extra for blanching and topping up','2|white onions, halved','1 bulb|garlic, halved across the cloves','80 g|fresh ginger, sliced','2|leeks, chopped','6|spring onions','4|dried shiitake mushrooms'],
      ['Shoyu tare','140 ml|Japanese koikuchi soy sauce','40 ml|usukuchi soy sauce','100 ml|filtered water','10 g|dried shiitake mushrooms','8 g|dried kombu','20 g|fresh ginger, sliced','2|garlic cloves, crushed','15 g|light brown sugar','5 ml|rice vinegar'],
      ['Ajitsuke tamago',halves+1+'|large British Lion eggs, including one spare','100 ml|Japanese soy sauce','200 ml|water','25 g|caster sugar','2 slices|fresh ginger','1|garlic clove, crushed'],
      ['Sapporo-style noodles',flour+' g|strong white bread flour',flour*0.4+' g|cold water',salt+' g|food-grade powdered kansui for ramen',salt+' g|fine sea salt','For dusting|potato starch'],
      ...(duck?[['Five-spice duck',big?'2|boneless skin-on duck breasts, 200 g each':'1|large boneless skin-on duck breast, 300 g','½ tsp|Chinese five-spice powder','½ tsp|fine sea salt','¼ tsp|white pepper','1 tsp|light brown sugar']]:[]),
      ['Negi oil','60 g|chicken fat from the broth, topped up with rapeseed oil if needed','40 ml|neutral rapeseed oil','8|spring onions, roughly chopped','3|garlic cloves, sliced','15 g|fresh ginger, sliced'],
      ['Pulled chicken',(big?400:300)+' g|boneless skinless chicken thighs','200 ml|water','30 ml|Japanese soy sauce','15 g|light brown sugar','15 g|fresh ginger','2|garlic cloves','2|spring onions','1 tsp|toasted sesame oil'],
      ['Chicken scratchings',(big?300:duck?180:150)+' g|chicken skin','½ tsp|fine sea salt','¼ tsp|white pepper','¼ tsp|garlic powder','½ tsp|Japanese chilli flakes','½ tsp|toasted sesame seeds','A little|freshly grated orange zest'],
      ...(duck?[['Chicken karaage',(big?400:275)+' g|boneless skinless chicken thighs',(big?30:20)+' ml|Japanese soy sauce',(big?22:15)+' g|grated ginger',(big?3:2)+'|garlic cloves, grated','1 tsp|toasted sesame oil','1 tsp|caster sugar','½ tsp|white pepper',(big?120:80)+' g|potato starch',(big?30:20)+' g|rice flour','¼ tsp|fine sea salt','For deep-frying|neutral oil']]:[]),
      ['Glazed shiitake','100 g|fresh shiitake mushrooms','10 g|butter','1 tsp|soy sauce','½ tsp|brown sugar'],
      ['Finishing touches','60 g|fresh beansprouts','½|white onion, very finely diced','4|spring onions, finely sliced']
    ],
    phases:{'Day 1 · 11:00':'The stockpot','Day 1 · 12:00':'Noodles & seasoning','Day 1 · 19:00':'The overnight rest','Day 2 · 09:00':'The toppings','Day 2 · 12:15':'The final countdown'},
    recipe:[
      ['Day 1 · 11:00','Blanch the bones',[
        'Cover the carcasses, wings and feet with cold water in the stockpot. Bring to a rolling boil for <b>10 minutes</b>. Drain carefully, discard the water and clean the pot. Skim away any remaining scum.',
        'Meanwhile, cover the 10 g dried shiitake and 8 g kombu for the tare with 100 ml filtered water in a small container. Refrigerate for <b>4 hours</b>.'
      ]],
      ['Day 1 · 11:30','Build the chicken broth',[
        'Return the bones to the pot with <b>6 litres fresh filtered water</b>. Bring to the boil and skim thoroughly.',
        'Keep at a lively, steady simmer for <b>6 hours</b> from the point it starts simmering. Check regularly, topping up with boiling water to keep everything submerged. Leave it unsalted.'
      ]],
      ['Day 1 · 12:00','Hydrate the noodle dough',[
        'Dissolve <b>'+salt+' g powdered kansui</b> and <b>'+salt+' g salt</b> in <b>'+flour*0.4+' g cold water</b>. Drizzle slowly into <b>'+flour+' g bread flour</b>, stirring with chopsticks until evenly crumbly.',
        'Seal in a sturdy food bag. Rest for <b>45 minutes</b>, compress into a sheet with a rolling pin and rest another <b>30 minutes</b>.'
      ],'Damp breadcrumbs are precisely what we’re after here. Resist the temptation to add water.'],
      ['Day 1 · 13:20','Roll and cut',[
        'Divide in two. Flatten each portion by hand until it fits the widest setting of the pasta machine without forcing the rollers. Pass through, fold in half and repeat four times. Rest if it springs back.',
        'Reduce the roller gap gradually to <b>1.5 mm</b>. Cut strands 2–2.5 mm wide. Dust with potato starch and scrunch gently to make waves.',
        'Weigh out two <b>'+noodles+' g</b> nests. Seal separately and refrigerate overnight.'
      ]],
      ['Day 1 · 15:15','Make the shoyu tare',[
        'Warm the soaked kombu and mushrooms in their soaking liquid to <b>65°C</b> and hold for <b>30 minutes</b>. Remove the kombu.',
        'Add both soy sauces, 20 g ginger, two crushed garlic cloves and 15 g sugar. Heat gently for <b>15 minutes</b> without a hard boil. Stir in the vinegar off the heat. Strain, cool and refrigerate.'
      ]],
      ['Day 1 · 17:30','Char the aromatics',[
        'Once the broth has simmered for six hours, char the cut faces of the onions and halved garlic bulb in a dry pan.',
        'Add them to the pot with the 80 g ginger, leeks, six spring onions and four dried shiitake. Simmer another <b>90 minutes</b>.'
      ]],
      ['Day 1 · 19:00','Strain and portion',[
        'Strain through a fine sieve. Reduce the unsalted stock to <b>3.6 litres</b>, or top up with boiling water if it has reduced too far.',
        'Divide between shallow containers. Cool quickly in an ice bath and refrigerate within two hours. Keep the fat for tomorrow.',
        'Once chilled, set aside <b>'+2*broth+' ml</b> for lunch. Freeze the remaining <b>'+spare+' ml</b> in '+(style==='deluxe'?'six 450 ml portions':'labelled portions')+'.'
      ],'By morning the broth should wobble like soft jelly.'],
      ['Day 1 · 20:15','Prepare the egg marinade',[
        'Warm 100 ml soy sauce, 200 ml water, 25 g sugar, two ginger slices and a crushed garlic clove until the sugar dissolves. Cool completely in an ice bath.'
      ]],
      ['Day 1 · 20:40','Marinate the eggs',[
        'Lower <b>'+(halves+1)+' fridge-cold eggs</b> into boiling water. Cook for <b>6 minutes 45 seconds</b>, then plunge into iced water for 10 minutes.',
        'Peel carefully. Put in a small food bag with the cold marinade, expel the air and seal. Refrigerate for <b>12–16 hours</b>.'
      ],'The spare egg has been allocated to quality assurance.'],
      ...(duck?[['Day 1 · 21:00','Dry the duck skin',[
        'Pat the duck dry. Score the skin in a fine diamond pattern without cutting the flesh. Rub five-spice, white pepper and brown sugar into the flesh only. Salt the skin.',
        'Refrigerate skin-side up on a rack over a deep tray on the bottom shelf, uncovered and well away from ready-to-eat food.'
      ]]]:[]),
      ['Day 2 · 09:00','Drain the eggs',[
        'Remove the eggs from their marinade after 12–16 hours. Discard the marinade and refrigerate the eggs in a closed container until assembly.'
      ]],
      ['Day 2 · 10:30','Render the scratchings',[
        'Heat the oven to <b>180°C fan</b>. Scrape excess fat from the chicken skin and pat dry. Lay flat between parchment sheets and sandwich between two trays.',
        'Bake for <b>25–35 minutes</b> until cooked through and golden. Remove the upper tray and top paper for a further 5 minutes if needed.',
        'Set on a rack. Mix the salt, white pepper, garlic powder, chilli flakes, sesame seeds and orange zest. Season the warm skin to taste and break into crisp fragments. Keep dry.'
      ]],
      ['Day 2 · 10:45','Make the negi oil',[
        'Lift the chilled chicken fat from the broth. Put 60 g in a saucepan with 40 ml rapeseed oil, eight chopped spring onions, three sliced garlic cloves and 15 g ginger.',
        'Cook very gently for <b>25–35 minutes</b> until the onions are deep gold. Strain through a fine sieve. Allow <b>'+oil+' ml per bowl</b>.'
      ]],
      ['Day 2 · 11:20','Braise and pull the chicken',[
        'Put the thighs for pulling in a snug saucepan with 200 ml water, 30 ml soy sauce, 15 g brown sugar, 15 g ginger, two garlic cloves and two spring onions.',
        'Cover and simmer for <b>35–45 minutes</b> until fork-tender. Check the centre reaches <b>75°C for 30 seconds</b>. Lift out and pull into strands with two forks.',
        'Strain the liquid and reduce until lightly syrupy. Toss the meat with a few spoonfuls and a teaspoon of sesame oil. Keep hot and covered.'
      ]],
      ...(karaage?[['Day 2 · 11:40','Marinate the karaage',[
        'Cut the separate batch of chicken thighs into 3 cm pieces. Toss with the karaage soy sauce, grated ginger, garlic, sesame oil, sugar and white pepper. Cover and refrigerate for <b>45 minutes</b>.',
        'Mix the potato starch, rice flour and salt in a shallow bowl. Prepare a rack for draining.'
      ]]]:[]),
      ['Day 2 · 12:15','Glaze the shiitake',[
        'Bring <b>'+2*broth+' ml chicken broth</b> back to a boil, then keep hot. Bring a large separate pan of unsalted water to the boil for the noodles.',
        'Remove the tough mushroom stems. Slice the caps and sauté in butter until golden. Add 1 tsp soy sauce and ½ tsp brown sugar. Toss until glossy.',
        'Cook the beansprouts in boiling water until steaming hot throughout. Drain well.'
      ]],
      ...(karaage?[['Day 2 · 12:25','Coat the chicken',[
        'Drain the chicken and discard the marinade. Press each piece firmly into the starch mixture for craggy edges. Set on a separate tray and chill until frying.'
      ]]]:[]),
      ['Day 2 · 12:30',duck?'Render the duck':'Prepare the bowls',[
        ...(duck?['Set the duck skin-side down in a cold, dry pan. Cook over medium-low heat for <b>12–16 minutes</b>, pouring off fat as it collects.',
        'When the skin is deep gold, turn and sear for 2 minutes. Finish in a <b>180°C fan oven</b> until the centre reaches <b>75°C for 30 seconds</b>. Rest uncovered, skin up, for 8–10 minutes.']:[]),
        'Set out two large bowls. Soak the diced white onion in iced water for 10 minutes, then drain. Slice the four spring onions finely.'
      ]],
      ...(karaage?[['Day 2 · 12:46','Double-fry the karaage',[
        'Once the duck is in the oven, heat the frying oil. If using a saucepan, keep it no more than a third full of oil.',
        'Fry in small batches at <b>160°C for 4–5 minutes</b>, or until cooked through. Check the thickest piece reaches <b>75°C for 30 seconds</b>. Drain on a clean rack for 5 minutes.',
        'Raise the oil to <b>190°C</b>. Fry again for <b>45–60 seconds</b> until deeply golden. Drain on the rack. Switch off the heat before turning to the noodles.'
      ],'If you’re cooking alone, give the frying your full attention. Lunch can wait a few minutes.']]:[]),
      ['Just before serving','Season each bowl',[
        'Warm the bowls with hot water, then empty. Halve <b>'+halves+' egg'+(halves===1?'':'s')+'</b> lengthways.'+(duck?' Slice the rested duck 5 mm thick.':''),
        'Measure <b>'+tare+' ml tare</b> per bowl, starting at the lower end. Add <b>'+oil+' ml negi oil</b> and <b>'+broth+' ml steaming broth</b> to each. Taste before adding more tare.'
      ]],
      ['Last 2 minutes','Cook the noodles',[
        'Shake off the loose starch. Drop both <b>'+noodles+' g nests</b> into the vigorously boiling noodle water. Stir to separate. Cook for <b>90–120 seconds</b>, tasting for a springy bite.',
        'Drain thoroughly, divide between bowls and lift with chopsticks to fold the strands neatly into the broth.'
      ]],
      ['Serve immediately','Dress each bowl',[
        'Arrange 40 g glazed shiitake at two o’clock, <b>'+halves+' soy egg '+(halves===1?'half':'halves')+'</b> at four and <b>'+pulled+' g pulled chicken</b> at six. Add 30 g beansprouts and 15 g diced onion at ten.',
        ...(duck?['Fan <b>'+duck+' g sliced duck</b> across the top and nestle <b>'+karaage+' g karaage</b> at eight o’clock. Rest both on the noodles with the crisp edges above the broth.']:[]),
        'Finish in the centre with two sliced spring onions and <b>'+skin+' g chicken scratchings</b>. Serve with exceptionally cold homemade peach iced tea.'
      ],'I have gone to considerable trouble to make the chicken skin crisp. It would be a shame to drown it now.']
    ]
  }
})()
