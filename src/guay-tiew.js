const guayTiew = (() => {
  const bowls = {
    light:['Light lunch',400,50,60,4,1],
    house:['House Special',500,75,85,6,2],
    extra:['Extra everything',650,100,130,10,3]
  }
  const noodles = {
    'sen-lek':['Sen Lek','dried medium-thin flat rice noodles','Soak according to the packet until flexible but still firm. Blanch in boiling water until silky with a little bite.',1],
    'sen-mee':['Sen Mee','dried rice vermicelli','Soak as directed, drain and dip briefly in boiling water until just tender. Lift out immediately with a sieve.',1],
    'sen-yai':['Sen Yai','fresh wide rice noodles','Gently separate the wide ribbons before blanching. Heat through according to the packet, lifting gently to keep the ribbons intact.',2],
    'ba-mee':['Ba Mee','fresh Chinese egg noodles','Shake off loose flour. Boil according to the packet, separating the strands with chopsticks until springy.',1.6],
    'gao-lao':['Gao Lao','broth and toppings without noodles','',0]
  }
  const meats = {both:'Velvet pork & meatballs',velvet:'Velvet pork only',balls:'Meatballs only'}
  const query=new URLSearchParams(location.search)
  const select=(param,options,fallback)=>Object.hasOwn(options,query.get(param))?query.get(param):fallback
  const picks={pork:select('pork',meats,'both'),noodle:select('noodle',noodles,'sen-lek'),bowl:select('bowl',bowls,'house')}
  const [size,ml,dry,basePork,baseBalls,oil]=bowls[picks.bowl]
  const [type,description,method,factor]=noodles[picks.noodle]
  const grams=Math.round(dry*factor)
  const pork=picks.pork==='balls'?0:picks.pork==='velvet'?{light:110,house:155,extra:240}[picks.bowl]:basePork
  const balls=picks.pork==='velvet'?0:picks.pork==='balls'?{light:9,house:13,extra:20}[picks.bowl]:baseBalls
  const batches=balls>15?2:1
  const raw=pork===85?220:Math.ceil(pork*2.6/10)*10
  const scale=amount=>Math.round(amount*raw/220*100)/100
  const portion=(p,b)=>[p&&p+' g cooked velvet pork',b&&b+' meatballs'].filter(Boolean).join(' · ')
  const chooser=(key,title,options,label)=>`<div class="blends" id="pick-${key}"><h3>${title}</h3>`+
    Object.keys(options).map(id=>{
      const next={...picks,[key]:id}
      const href=`?recipe=guay-tiew-nam-sai&pork=${next.pork}&noodle=${next.noodle}&bowl=${next.bowl}#pick-${key}`
      const [heading,detail]=label(id)
      return `<a href="${href}" ${picks[key]===id?'aria-current="true"':''}><b>${heading}</b><span>${detail}</span></a>`
    }).join('')+'</div>'
  const controls=`<p data-guay="${Object.values(picks).join('-')}">Choices are per bowl. The checklist serves two.</p>`+
    chooser('pork','Choose your pork',meats,id=>[meats[id],id==='both'?portion(basePork,baseBalls):id==='velvet'?'Extra slices of tenderloin':'Extra smooth pork meatballs'])+
    chooser('noodle','Choose your noodles',noodles,id=>{
      const [label,desc,,ratio]=noodles[id]
      return [label,ratio?Math.round(dry*ratio)+' g '+desc:desc]
    })+
    chooser('bowl','Choose your bowl',bowls,id=>{
      const [label,vol,weight,,,fat]=bowls[id]
      return [label,vol+' ml broth · '+(grams?Math.round(weight*factor)+' g noodles · ':'')+fat+' tsp each of garlic oil and crisp garlic']
    })+`<p><b>${size} · ${type}</b><br>${portion(pork,balls)} per person</p>`
  const groups=[
    ['Bangkok pork broth · 3 litres','1.5 kg|pork neck bones','500 g|pork back bones','500 g|chicken wings','5 litres|cold filtered water, plus extra for blanching','500 g|daikon, peeled and thickly sliced','2 large|white onions, halved','1 bulb|garlic, halved across the cloves','40 g|ginger, sliced','4|spring onions','3|dried shiitake mushrooms','2 tsp|white peppercorns, lightly cracked','20 g|yellow rock sugar','1½ tsp|fine sea salt','2 tbsp|Thai light soy sauce'],
    ...(balls?[[`Luk chin moo · about ${30*batches} meatballs`,250*batches+' g|lean boneless pork loin',30*batches+' g|trimmed pork back fat',55*batches+' g|crushed ice',12*batches+' g|tapioca starch',batches+' tsp|Thai light soy sauce',(batches===1?'½':'1')+' tsp|fine sea salt',batches+' tsp|caster sugar',(batches===1?'½':'1')+' tsp|white pepper',(batches===1?'¼':'½')+' tsp|baking powder',batches+'|small garlic clove, finely grated']]:[]),
    ...(pork?[['Velvet pork',raw+' g|boneless pork tenderloin, trimmed',scale(15)+' ml|Thai light soy sauce',scale(1)+' tsp|caster sugar',scale(2)+' tsp|cornflour',scale(15)+' ml|beaten egg white',scale(15)+' ml|cold water',scale(1)+' tsp|neutral oil',(raw===220?'¼':scale(0.25))+' tsp|white pepper',(raw===220?'⅛':scale(0.125))+' tsp|bicarbonate of soda']]:[]),
    ['Golden garlic & pork fat','80 g|pork back fat, finely diced','8 cloves|garlic, finely chopped','2 tbsp|water','1 tbsp|neutral oil, if needed','Pinch|fine sea salt'],
    ['Optional chilli vinegar','100 ml|Thai white vinegar','1 mild|red chilli','1 mild|green chilli','½ tsp|caster sugar'],
    ['To serve',2*ml+' ml|prepared pork broth from above',...(grams?[2*grams+' g|'+description+' ('+type+')']:[]),'100 g|Chinese broccoli (gai lan)','80 g|fresh beansprouts','3|spring onions',2*oil+' tsp|garlic oil from above',2*oil+' tsp|crispy garlic from above']
  ]
  return {
    title:'Guay Tiew Moo Nam Sai',heading:'Guay Tiew Moo <i>Nam Sai</i>',
    category:'A Night in Bangkok · Thai · ก๋วยเตี๋ยวหมูน้ำใส',
    intro:'A clear, pale amber broth sweetened with daikon and charred onion. Choose your pork, noodles and bowl size, then finish with golden garlic and a little white pepper.',
    comment:'I have spent the better part of four hours preparing a transparent soup, largely so that I can establish precisely what I have agreed to eat.',
    texture:'Clear pork broth · Five noodle options & golden garlic',
    alt:'The House Special with flat rice noodles, sliced pork, greens and golden garlic',
    duration:'About 4½ hours',clockTimes:true,groups,controls,
    equipment:'Large stockpot, damp muslin, fine sieve, slotted spoon, frying pan, two saucepans, heatproof bowl, sharp knife, probe thermometer'+(balls?', food processor':'')+' and two deep bowls.',
    note:'Allow about an hour of active work. Start the toppings while the broth simmers. With the broth, garlic oil'+(balls?', meatballs':'')+' and any vinegar prepared, allow about '+(pork?'30 minutes using pre-sliced pork, or 55 minutes if firming it in the freezer':'30 minutes')+'.',
    extra:`<details class="bread-notes"><summary>Target specification</summary><dl><dt>Broth clarity</dt><dd>10/10</dd><dt>Savoury depth</dt><dd>9/10</dd><dt>Natural sweetness</dt><dd>6/10</dd><dt>Garlic intensity</dt><dd>7/10</dd>${pork?'<dt>Pork tenderness</dt><dd>10/10</dd>':''}${grams?'<dt>Noodle silkiness</dt><dd>10/10</dd>':''}<dt>Spice</dt><dd>1/10</dd><dt>Coriander</dt><dd>0 g</dd><dt>Bones requiring negotiation</dt><dd>0</dd><dt>Likelihood of ordering another bowl</dt><dd>10/10</dd></dl></details>`,
    phases:{'00:00':'The Bangkok broth','02:30':'While the broth simmers','03:55':'The final assembly'},
    recipe:[
      ['00:00','Blanch the bones',[
        'Cover the pork bones and chicken wings with cold water. Bring to a rolling boil and blanch for <b>8 minutes</b>. Drain carefully and discard the blanching water. Remove any clinging scum and clean the stockpot.'
      ]],
      ['00:20','Keep the broth clear',[
        'Return the bones to the pot with <b>5 litres of filtered water</b>. Bring up to a simmer very slowly. Skim frequently for the first 30 minutes.',
        'Maintain a bare simmer for another <b>90 minutes</b>. A bubble should occasionally break the surface.'
      ]],
      ['02:10','Char the aromatics',[
        'Set the onions and halved garlic bulb cut-side down in a dry pan. Toast until golden with a few dark spots. Lightly toast the sliced ginger alongside.',
        'After the initial simmer, add these aromatics to the pot with the daikon, four spring onions, dried shiitake and cracked peppercorns. Simmer gently for another <b>90 minutes</b>. Set a reminder for 70 minutes to season the broth.'
      ],'I want the sweetness of the daikon to come through, so the star anise and cinnamon can sit this one out.'],
      ['02:30','Prik nam som · optional',[
        'Dissolve ½ tsp caster sugar in the white vinegar. Deseed and finely slice both chillies. Stir into the vinegar, cover and refrigerate for at least an hour.'
      ],'This belongs on the table. I reserve the right to make all decisions regarding the acidity and spiciness of my lunch.'],
      ...(balls?[['02:35','Chill the pork for luk chin moo',[
        'Cut the lean pork loin and its measured back fat into small cubes. Chill in the freezer for <b>25–35 minutes</b>, until very cold and firm but still easy to cut. Chill the processor bowl and blade.'
      ]]]:[]),
      ['02:40','Render the garlic oil',[
        'Put 80 g diced back fat and 2 tbsp water in a small saucepan. Heat gently for <b>20–30 minutes</b> until the water has evaporated and the fat has rendered. Strain. Measure 3 tbsp fat, topping up with neutral oil if needed.',
        'Add eight finely chopped garlic cloves to the warm fat. Cook on low, stirring frequently. As soon as the garlic turns pale gold, strain into a heatproof bowl. Season the garlic lightly and drain on kitchen paper. Keep the crisp garlic separate from the oil.'
      ]],
      ...(balls?[['03:10','Make a smooth pork paste',[
        (batches===2?'Divide the meatball ingredients evenly and process in two batches. ':'')+'Process the chilled loin and salt until sticky. Feed in the crushed ice gradually, then the chilled fat, soy, sugar, pepper and garlic.',
        'Add the tapioca starch and baking powder. Pulse until pale and completely smooth, pausing to chill the paste if it warms up. Cover and refrigerate for <b>30 minutes</b>.'
      ]]]:[]),
      ...(pork?[['03:15','Firm the tenderloin',[
        'Remove every trace of sinew from the tenderloin. Put it in the freezer for <b>20–25 minutes</b> to make thin slicing easier.'
      ]]]:[]),
      ['03:30','Season the stock',[
        'For the final <b>20 minutes</b> of the aromatic simmer, add the rock sugar, salt and 2 tbsp light soy sauce.'
      ]],
      ...(pork?[['03:40','Velvet the pork',[
        'Slice the tenderloin across the grain into <b>2 mm slices</b>. Massage in the soy, sugar, cold water, bicarbonate of soda and white pepper from the velvet pork list until the liquid is absorbed.',
        'Mix in the beaten egg white and cornflour. Finish with the neutral oil. Cover and refrigerate for <b>20–30 minutes</b>.'
      ]]]:[]),
      ['03:50','Strain and portion',[
        'Lift out the solids. Let the broth drain through a fine sieve lined with damp muslin. Do not press. Skim the fat and adjust to <b>3 litres</b> by reducing gently or adding boiling water.',
        `Keep <b>${2*ml} ml</b> for lunch. Divide the spare ${3000-2*ml} ml into shallow containers, cool rapidly and refrigerate or freeze within two hours.`
      ]],
      ['03:55','Prepare the greens',[
        ...(grams?[factor===1?'Check the packet now for soaking time. Start soaking the rice noodles before this step if they need longer than 25 minutes.':'Weigh the fresh noodles and keep covered until cooking.']:[]),
        'Discard woody ends and peel any fibrous skin from the broccoli. Slice tender stems thinly, cut the leaves into small pieces and finely slice the three spring onions. Trim the beansprouts.'
      ]],
      ...(pork?[['04:05','Water-velvet the pork',[
        'As soon as the 20–30 minute marinade is up, bring a separate saucepan of water to a gentle simmer. Slide in the pork a few slices at a time. Stir gently to separate.',
        'Poach until cooked through and steaming throughout, about 2–3 minutes depending on thickness. Lift out with a slotted spoon and keep hot, covered.'
      ],'The cornflour and egg white would cloud the broth. I have invested too much of my afternoon to permit this.']]:[]),
      ...(balls?[['04:10','Poach the meatballs',[
        'Heat a saucepan of water to <b>80–85°C</b>. With two damp teaspoons shape the paste into smooth bite-sized balls of about 12 g. Poach in batches for <b>8–12 minutes</b>, checking the largest reaches 75°C for 30 seconds.',
        `Reserve <b>${balls*2} meatballs</b>. Cool any surplus promptly in an ice bath, drain and freeze. If using previously frozen meatballs, thaw in the fridge before reheating.`
      ]]]:[]),
      ['Before serving','Warm the bowls and blanch the greens',[
        'Warm two deep bowls with hot water. Bring the strained broth to a simmer.'+(balls?' Add the cooked meatballs and heat until steaming hot throughout.':''),
        'In a separate pan of fresh boiling water, blanch the broccoli stems first, then add the leaves and beansprouts. Cook until tender and steaming hot throughout. Drain.'
      ]],
      ...(grams?[['Last minute','Cook the '+type,[
        `Allow <b>${grams} g ${description} per person</b>. ${method} Follow the packet timing for the thickness of your noodles.`,
        'Drain immediately and toss each portion with 1 tsp garlic oil. Empty the warmed bowls and lay the noodles in the centre.'
      ]]]:[]),
      ['To serve','Assemble the '+size,[
        (grams?'':'Empty the warm bowls. ')+`For each bowl, arrange <b>${portion(pork,balls)}</b> alongside 50 g Chinese broccoli and 40 g beansprouts. Ladle over <b>${ml} ml steaming broth</b>.`,
        (oil>Number(Boolean(grams))?`Drizzle over ${oil-(grams?1:0)} tsp garlic oil per bowl. `:'')+`Finish each bowl with ${oil} tsp crisp garlic, half the sliced spring onions and a delicate dusting of white pepper. Serve immediately with the optional vinegar on the side.`
      ],'Try the first half of the bowl as it comes. Then decide whether a few drops of chilli vinegar would improve matters.']
    ]
  }
})()
