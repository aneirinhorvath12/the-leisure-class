const vineLeaves = (() => {
  const leaves = '50–60|tender vine leaves in brine'
  const prep = ['00:00','Prepare the vine leaves',[
    'Separate and rinse the leaves. Soak in cold water for <b>20–30 minutes</b>, changing the water once or twice. Taste a corner before seasoning the filling.',
    'Meanwhile, start the filling. Once soaked, drain the leaves, snip off the stems and keep any torn leaves for lining the pan.'
  ]]
  const roll = amount => [
    'Lay a leaf shiny side down, stem end towards you. Spread <b>'+amount+'</b> of filling in a short line just above the stem.',
    'Fold the bottom flaps over the filling, tuck both sides in and roll away from you. Aim for a slender parcel about 6–7 cm long. Leave a little give for the rice to swell.',
    'Pack the rolls seam side down in snug circles, starting at the edge of the pan and working inwards.'
  ]
  const chill = 'Divide the rolls and a little cooking liquid between shallow dishes. Cool quickly and refrigerate within an hour of cooking. Chill overnight and eat within 24 hours of cooking.'
  const recipes = {
    'warak-enab-bi-zeit': {
      title:'Warak Enab bi Zeit', heading:'Warak Enab <i>bi Zeit</i>',
      category:'Lebanese · Vegetarian stuffed vine leaves', duration:'3 hours + overnight',
      intro:'Rice, ripe tomatoes, parsley and mint rolled in tender vine leaves. Underneath, a layer of potatoes quietly absorbs the lemon, olive oil and practically all the glory.',
      comment:'I have always been rather suspicious of vegetarianism as a political movement. As a filling for vine leaves, however, I think it makes an exceptionally compelling case for itself.',
      alt:'Lebanese vine leaves with golden potatoes, fresh mint, lemon and yoghurt',
      phases:{'00:00':'The filling','00:35':'Line & roll','01:15':'The slow simmer','03:00':'Overnight'},
      groups:[
        ['The base',leaves,'2 large|waxy potatoes','2 large|ripe tomatoes'],
        ['The filling','180 g|Egyptian short-grain rice','3 large|ripe plum tomatoes','1 medium|white onion','80 g|flat-leaf parsley','20 g|fresh mint leaves','3|spring onions','90 ml|extra virgin olive oil','80 ml|fresh lemon juice','1 tbsp|pomegranate molasses','1 tsp|Lebanese seven spice','½ tsp|black pepper','1 tsp|fine sea salt, to taste'],
        ['The cooking liquid','400 ml|hot water, plus extra as needed','80 ml|fresh lemon juice','60 ml|extra virgin olive oil','4|garlic cloves, lightly crushed','Up to ½ tsp|fine sea salt'],
        ['To serve','To taste|fresh lemon juice and extra virgin olive oil','Optional|Lebanese yoghurt, mint and lemon wedges']
      ],
      recipe:[prep,
        ['00:02','Wash and chop',[
          'Rinse the rice until the water runs clear. Soak for <b>20 minutes</b> and drain well.',
          'Finely dice the plum tomatoes and white onion. Chop the parsley, mint and spring onions very finely by hand.'
        ]],
        ['00:22','Save the juices',[
          'Mix the rice and vegetables with the herbs, 90 ml oil, 80 ml lemon juice, pomegranate molasses, seven spice, pepper and salt.',
          'Leave for <b>15 minutes</b>, then drain in a sieve over a bowl. Save every drop for the pan.'
        ]],
        ['00:35','Build the base',[
          'Peel the potatoes and slice them and the two remaining tomatoes into 5 mm rounds. Line the pan with torn leaves, then overlap the potatoes and top with tomato slices.'
        ]],
        ['00:40','Roll the leaves',[...roll('one level teaspoon'),'Scatter the garlic between layers.']],
        ['01:15','Simmer gently',[
          'Mix the reserved juices with the hot water, lemon juice and oil. Taste before adding salt. Pour in enough to just cover the rolls and weigh them down with an inverted heatproof plate.',
          'Bring to a gentle simmer, cover and cook on the lowest heat for <b>90–105 minutes</b>. Check occasionally and top up with hot water if needed. Taste one. The leaf should yield easily and the rice should be tender.'
        ]],
        ['03:00','Leave overnight',[
          'Let the pan settle for up to 20 minutes. Lift out the rolls and rescue the potatoes from underneath.',chill,
          'Take out 20 minutes before serving. Finish with fresh lemon and olive oil. Serve with the potatoes, cold yoghurt, mint and lemon wedges.'
        ],'I would count the potatoes before inviting anyone into the kitchen.']
      ]
    },
    'warak-enab-bi-lahme': {
      title:'Warak Enab bi Lahme', heading:'Warak Enab <i>bi Lahme</i>',
      category:'Lebanese · Lamb-stuffed vine leaves', duration:'4 hr 10 min',
      intro:'Spiced minced lamb and rice wrapped in vine leaves and braised over six lamb shoulder chops. Lift the tender lamb off the bone in the kitchen and serve it over the rolls with cold garlic yoghurt.',
      comment:'It occurred to me that the principal shortcoming of a vine leaf stuffed with lamb was the absence of a second, considerably larger piece of lamb underneath it.',
      alt:'Boneless pieces of braised lamb shoulder over lamb-stuffed vine leaves with garlic',
      phases:{'00:00':'The lamb','00:30':'Roll & layer','01:10':'The braise','03:40':'Debone & serve'},
      groups:[
        ['The base',leaves,'6|bone-in lamb shoulder chops, about 900 g','2 tbsp|olive oil','1 tsp|Lebanese seven spice','½ tsp|ground cinnamon','To taste|salt and black pepper'],
        ['The filling','300 g|minced lamb, 20% fat','150 g|Egyptian short-grain rice','1 small|onion, finely grated','1 tbsp|melted ghee','1½ tsp|Lebanese seven spice','½ tsp|ground cinnamon','¼ tsp|freshly grated nutmeg','½ tsp|black pepper','1 tsp|fine sea salt'],
        ['The broth','700 ml|unsalted homemade lamb stock, plus extra as needed','100 ml|fresh lemon juice','8|garlic cloves, lightly crushed','1 tsp|dried mint','30 g|butter','To taste|salt'],
        ['Garlic yoghurt','300 g|full-fat strained yoghurt','1 small|garlic clove, grated','1 tbsp|lemon juice','1 tbsp|extra virgin olive oil','Pinch|sea salt']
      ],
      recipe:[prep,
        ['00:03','Brown the chops',[
          'Wash the rice, soak for <b>15 minutes</b>, then drain thoroughly. Meanwhile, season the chops with 1 tsp seven spice, ½ tsp cinnamon, salt and pepper.',
          'Heat the olive oil in the casserole. Brown the chops in batches for <b>3 minutes per side</b>. Keep the fat and browned bits in the pan and arrange the chops across the base.'
        ]],
        ['00:25','Mix the filling',[
          'Gently combine the raw minced lamb, drained rice, grated onion, melted ghee and filling spices and salt with your fingertips. Keep the mixture loose.'
        ]],
        ['00:30','Roll over the lamb',[...roll('one heaped teaspoon'),'Lay the rolls directly on the chops, scattering the crushed garlic between layers.']],
        ['01:10','Braise slowly',[
          'Pour over enough hot stock to just cover the rolls. Season lightly, sprinkle with dried mint and dot with butter. Rest an inverted heatproof plate on top.',
          'Bring to a gentle simmer, cover and cook on a very low heat for <b>1 hour 45 minutes</b>. Top up with hot stock if needed.'
        ]],
        ['01:25','Make the garlic yoghurt',[
          'Stir the grated garlic, 1 tbsp lemon juice, 1 tbsp olive oil and a pinch of salt into the yoghurt. Cover and chill for at least 30 minutes.'
        ]],
        ['02:55','Add the lemon',[
          'Pour the 100 ml lemon juice down the side. Simmer for another <b>30–45 minutes</b>. The rice and leaves should be tender and a fork should slip easily into the chops.',
          'Check the centre of a thick roll with a clean probe. The lamb filling should reach <b>75°C for 30 seconds</b>. Continue cooking if needed.'
        ]],
        ['03:40','Rest the vine leaves',[
          'Rest off the heat for <b>20 minutes</b>. Remove the plate and ladle the broth through a fine sieve into a jug.',
          'Gently lift the rolls onto a warm serving platter, checking underneath for any loose bone fragments. Cover to keep warm.'
        ]],
        ['04:00','Take the lamb off the bone',[
          'Transfer all six chops to a clean plate. Use two forks to ease the meat off the bones in tender, bite-sized pieces.',
          'Discard the bones, gristle and excess fat. Check each piece for small bone fragments before arranging the lamb over the vine leaves.'
        ],'I’m perfectly happy for the bones to contribute to dinner. I draw the line at inviting them to the table.'],
        ['04:10','Serve',[
          'Spoon a little hot strained broth over the lamb and rolls. Serve with the cold garlic yoghurt, warm Lebanese bread and cucumber salad.'
        ]]
      ]
    },
    'yaprak-sarma': {
      title:'Zeytinyağlı Yaprak Sarma', heading:'Zeytinyağlı <i>Yaprak Sarma</i>',
      category:'Turkish · Vegetarian stuffed vine leaves', duration:'2 hr 45 min + overnight',
      intro:'Slender vine leaves filled with Baldo rice, toasted pine nuts, currants and cinnamon. Best eaten on a shaded terrace overlooking the Bosphorus.',
      comment:'The Ottoman Empire lasted approximately six centuries. Having considered the matter at some length, I suspect the catering helped.',
      alt:'Turkish vine leaves with pine nuts, currants, dill and lemon on blue and white ceramic',
      phases:{'00:00':'Pine nuts & onions','00:30':'The spiced rice','00:50':'Roll & simmer','02:45':'Overnight'},
      groups:[
        ['The leaves',leaves],
        ['The filling','200 g|Turkish Baldo rice','3 medium|white onions, very finely diced','120 ml|extra virgin olive oil','35 g|pine nuts','35 g|dried currants (kuş üzümü)','1½ tsp|caster sugar','1 tsp|ground allspice','¾ tsp|ground cinnamon','½ tsp|black pepper','1 tsp|dried mint','20 g|fresh dill','15 g|flat-leaf parsley','10 g|fresh mint','1 tsp|fine sea salt','180 ml|hot water','2 tbsp|fresh lemon juice'],
        ['To cook','350 ml|hot water, plus extra as needed','50 ml|extra virgin olive oil','1|lemon, thinly sliced and deseeded','2 tbsp|fresh lemon juice','Up to ½ tsp|salt'],
        ['To serve','To taste|fresh dill, lemon and olive oil','Optional|strained Turkish yoghurt and pide']
      ],
      recipe:[prep,
        ['00:02','Toast the pine nuts',[
          'Wash and drain the rice. Soak the currants in warm water for <b>15 minutes</b>, then drain.',
          'Warm 120 ml oil in a wide frying pan over medium-low heat. Toast the pine nuts until pale gold and lift out with a slotted spoon.'
        ]],
        ['00:08','Soften the onions',[
          'Add the onions and a pinch of the salt to the fragrant oil. Cook gently for <b>20–25 minutes</b> until translucent and sweet. Keep them pale.'
        ]],
        ['00:30','Perfume the rice',[
          'Stir the rice into the onions for <b>3 minutes</b> until glossy. Add the nuts, currants, sugar, allspice, cinnamon, pepper, dried mint and remaining filling salt.',
          'Pour in 180 ml hot water. Cover and cook gently for <b>7–8 minutes</b>. The water should be absorbed and the grains still firm in the centre.'
        ]],
        ['00:41','Fold in the fresh herbs',[
          'Take off the heat. Fold in the finely chopped dill, parsley and fresh mint with 2 tbsp lemon juice. Spread on a tray until cool enough to handle.'
        ]],
        ['00:50','Roll the sarma',['Line the saucepan with spare vine leaves.',...roll('a generous teaspoon'),'Lay the lemon rounds over the top.']],
        ['01:35','Simmer gently',[
          'Mix 350 ml hot water with 50 ml oil, 2 tbsp lemon juice and salt if needed. Pour over the rolls until almost covered. Add extra hot water if necessary.',
          'Weigh down with an inverted heatproof plate. Cover and simmer gently for <b>50–70 minutes</b>. Check a roll for tender rice and a silky leaf.'
        ]],
        ['02:45','Serve the following day',[chill,'Take the chill off just before serving. Finish with dill, lemon and olive oil. Bring out the strained yoghurt and warm pide.']]
      ]
    }
  }
  const descriptions = ['Lebanese · Lemon, mint & olive oil','Lebanese · Spiced lamb & garlic yoghurt','Turkish · Pine nuts, currants & cinnamon']
  for (const [key,dish] of Object.entries(recipes)) {
    dish.yieldLabel = '40–50 rolls · Serves 6 as mezze'
    dish.equipment = 'Kitchen scissors, sieve, bowls, sharp knife, heavy 24 cm casserole with lid and a heatproof plate that fits inside.' +
      (key==='warak-enab-bi-lahme'?' Grater, thermometer, ladle, fine sieve, jug, two forks and a deep serving platter.':key==='yaprak-sarma'?' Wide frying pan, slotted spoon and shallow dishes.':' Shallow serving dishes.')
    dish.note = 'Times are approximate, in hours and minutes from the start. Allow extra time for your first batch of rolls. Start checking for tenderness at the shorter cooking time.'
    dish.controls = '<div class="blends"><h3>Choose your vine leaves</h3>'+Object.entries(recipes).map(([id,d],i)=>
      `<a href="?recipe=${id}#ingredients" ${id===key?'aria-current="true"':''}><b>${d.title}</b><span>${descriptions[i]}</span></a>`
    ).join('')+'</div>'
  }
  return recipes
})()
