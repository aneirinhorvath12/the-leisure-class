// The Emperor’s Table, dishes 04–09.
Object.assign(emperorsTable, {
  'xiao-long-bao': {
    title:'Xiao Long Bao', heading:'Xiao <i>Long Bao</i>', category:'Shanghai · 小籠包',
    aliases:'Shanghai pork soup dumplings xiaolongbao xiao long bao 小笼包 dim sum',
    duration:'4 hr + overnight', serves:4, yieldLabel:'Makes 24 · Serves 4', clockTimes:true,
    intro:'Hand-pleated dumplings with a little ball of pork and a remarkably generous quantity of fragrant broth. The soup goes in cold, in tiny cubes, and comes out hot into a porcelain spoon.',
    comment:'I’ve never understood why restaurants bring six dumplings to a table of four. It immediately changes the atmosphere.',
    credit:'Soup dumpling technique from The Woks of Life',
    source:'https://thewoksoflife.com/steamed-shanghai-soup-dumplings-xiaolongbao/',
    alt:'A Shanghai soup dumpling resting in a porcelain spoon with a little of its clear broth and a bamboo basket behind.',
    equipment:'Small stockpot, fine sieve, shallow dish, scales, rolling pin, clean damp cloth, perforated baking parchment, bamboo steamer, probe thermometer and porcelain soup spoons.',
    note:'Start the broth the night before. The times below are a plan for lunch at one. Allow a little longer if you are learning to pleat, and bring each basket to the table as soon as it is ready.',
    groups:[
      ['The soup jelly','300 g|chicken wings','120 g|pork skin, excess fat removed','850 ml|cold water, plus extra for blanching','4 slices|fresh ginger','2|spring onions, bruised','1 tbsp|Shaoxing wine','½ tsp|fine sea salt'],
      ['The wrappers','180 g|plain flour, plus a little for rolling','95 ml|warm water','¼ tsp|fine sea salt'],
      ['The filling','220 g|minced pork shoulder, about 20% fat','170 g|chilled soup jelly from above','1 tbsp|light soy sauce','2 tsp|Shaoxing wine','1 tsp|toasted sesame oil','1 tsp|caster sugar','1 tsp|finely grated fresh ginger','1|spring onion, very finely chopped','¼ tsp|ground white pepper'],
      ['For the table','60 ml|Chinkiang vinegar','15 g|fresh ginger, peeled','1 pot|jasmine green tea pearls, freshly brewed']
    ],
    phases:{'Day 1 · 18:00':'The soup jelly','Day 2 · 11:15':'The wrappers & filling','Day 2 · 12:10':'Folding the dumplings','Day 2 · 12:45':'The bamboo baskets'},
    recipe:[
      ['Day 1 · 18:00','Blanch the wings and pork skin',[
        'Cover the wings and skin with cold water in a small pot. Bring to the boil and cook for <b>3 minutes</b>.',
        'Drain, discard the water and clean the pot. Return the wings and skin to it.'
      ]],
      ['Day 1 · 18:10','Draw out the broth',[
        'Add <b>850 ml fresh cold water</b>, four slices of ginger, the two bruised spring onions and <b>1 tbsp Shaoxing wine</b>.',
        'Bring to a gentle bubble, partially cover and simmer for <b>2 hours</b>. Skim the surface occasionally. The pork skin supplies the gelatine that holds the soup together.'
      ]],
      ['Day 1 · 20:10','Set the jelly',[
        'Strain into a clean saucepan, discarding the solids. Reduce the broth to <b>250 ml</b>, then season with the half teaspoon of salt.',
        'Pour into a shallow dish, cool promptly and refrigerate within two hours. Cover and leave overnight. In the morning lift off the thin cap of fat.'
      ],'The jelly needs to hold a clean edge when cut. If it is still liquid, reduce it a little further and chill again before filling the wrappers.'],
      ['Day 2 · 11:15','Knead the dough',[
        'Work <b>180 g plain flour, 95 ml warm water and ¼ tsp salt</b> into a dough. Knead for <b>10 minutes</b> until smooth.',
        'Cover and rest for <b>45 minutes</b>. Cut the serving ginger into fine matchsticks and divide it and the vinegar between four saucers.'
      ]],
      ['Day 2 · 11:45','Fold in the cold soup',[
        'Beat the pork with the soy, <b>2 tsp Shaoxing wine</b>, sesame oil, sugar, grated ginger, chopped spring onion and white pepper for about <b>3 minutes</b>. Stop when the meat sticks to the spoon.',
        'Weigh out <b>170 g cold jelly</b>. Cut into 4 mm dice, fold gently through the meat and refrigerate. Keep the rest cold for another use.'
      ]],
      ['Day 2 · 12:10','Roll twenty-four wrappers',[
        'Line the steamer with perforated parchment. Roll the dough into a rope on a lightly floured board. Divide into <b>24 pieces</b>, about 11–12 g each. Cover with a damp cloth.',
        'Roll one piece at a time to an <b>8–9 cm circle</b>. Roll from the edge towards the middle, rotating between strokes to leave a slightly thicker base.'
      ]],
      ['Day 2 · 12:15','Gather the pleats',[
        'Take enough cold filling for a few dumplings at a time. Cup a wrapper in your palm and place <b>about 18 g</b> in the middle.',
        'Pinch two neighbouring points on the rim together. Bring the next little fold to the pinch and turn the dumpling as you work. Aim for <b>12–18 pleats</b>.',
        'Pinch the opening completely shut, checking for gaps. Set each parcel on its base with space to expand. Keep later batches covered and chilled.'
      ],'If the jelly starts to soften, pop the bowl back in the fridge. A little patience here saves a great deal of soup.'],
      ['Day 2 · 12:45','Steam in batches',[
        'Bring the water below the basket to a vigorous boil. It should sit clear of the parchment. Cover and steam for <b>8–10 minutes</b> once the steam comes through.',
        'Check the pork in a dumpling from the top basket with a clean probe. It should reach <b>75°C for 30 seconds</b>. Allow longer if needed.'
      ]],
      ['Day 2 · 13:00','A spoonful of soup',[
        'Bring out the baskets with the ginger vinegar and a pot of jasmine pearl tea. Lift each dumpling gently by its pleated top into a soup spoon.',
        'Open a small hole in the side. Let the broth cool a little, sip it from the spoon and finish the dumpling with the vinegar.'
      ]]
    ]
  },
  'peking-duck': {
    title:'Imperial Peking duck', heading:'Imperial <i>Peking duck</i>', category:'Beijing · 北京烤鸭',
    aliases:'whole roast crispy duck pancakes Beijing kaoya Hakkasan Peking duck',
    duration:'2 days', serves:4, yieldLabel:'Serves 4 · Two courses', clockTimes:true, track:true, timetable:true,
    intro:'Four warm Mandarin pancakes arrive on each plate, already rolled around crisp-skinned duck, cool cucumber and sweet bean sauce. The boneless leg meat follows, glazed with ginger and Shaoxing wine over jasmine rice.',
    comment:'I’ll happily spend two days making dinner. I draw the line at having to finish it once I’ve sat down.',
    credit:'Inspired by the two-course Peking duck at Hakkasan Mayfair',
    source:'https://hakkasan.com/mayfair-london/menus/a-la-carte/',
    alt:'Four finished Mandarin pancake rolls with lacquered Peking duck and green cucumber batons on an imperial yellow plate.',
    note:'Start the day before. Choose when the first plates should arrive. The schedule allows time to carve and roll all sixteen pancakes in the kitchen. Give the duck extra time if it needs it. The temperature of the meat takes priority over the clock.',
    equipment:'Deep roasting tin, wire rack, large lidded food-safe box with a raised rack, clean pastry brushes, kitchen paper, rolling pin, dry frying pan, bamboo steamer, thermometer, small saucepan, carving knife, wok, four warm plates and four shallow bowls.',
    groups:[
      ['The duck','1|whole duck, 2.4–2.6 kg','12 g|fine sea salt','1 tsp|Chinese five-spice powder','4 slices|fresh ginger','2|star anise','½|orange, quartered'],
      ['The lacquer','50 g|maltose','100 ml|boiling water','15 ml|Chinese red rice vinegar','1 tsp|dark soy sauce'],
      ['Sixteen Mandarin pancakes','200 g|plain flour','130 ml|boiling water','¼ tsp|fine sea salt','1 tbsp|toasted sesame oil','1 tbsp|neutral oil'],
      ['Sweet bean sauce','60 g|sweet bean paste (tianmianjiang)','1 tbsp|honey','1 tbsp|water','1 tsp|light soy sauce','1 tsp|rendered duck fat from the roast','½ tsp|toasted sesame oil'],
      ['First service · Four rolls each','2|baby cucumbers, skin on','16|Mandarin pancakes from above','1 bowl|warm sweet bean sauce from above'],
      ['Second service · Ginger & Shaoxing','All|remaining roasted duck meat, picked off the bone','25 g|fresh ginger, finely julienned','1 tbsp|rendered duck fat','1 tbsp|Shaoxing wine','1 tbsp|light soy sauce','80 ml|unsalted duck stock or chicken stock','½ tsp|caster sugar','½ tsp|cornflour','1 tsp|cold water','1 pinch|ground white pepper','4 portions|steamed jasmine rice']
    ],
    extra:'<details class="bread-notes"><summary>Technique notes</summary><p>For more on the home oven method, see <a href="https://redhousespice.com/peking-duck/">Red House Spice</a>. The paired pancake technique comes from <a href="https://thewoksoflife.com/easy-peking-duck-mandarin-pancakes/">The Woks of Life</a>.</p></details>',
    phases:{'Day 1 · 16:00':'The lacquer','Day 2 · 16:00':'Mandarin pancakes','Day 2 · 17:40':'The roast','Day 2 · 19:30':'First service · Duck & cucumber rolls','Day 2 · 20:20':'Second service · Ginger & Shaoxing'},
    recipe:[
      ['Day 1 · 16:00','Prepare the duck',[
        'Check the use-by date covers tomorrow’s roast. Remove the giblets and trim the loose fat around the cavity. Pat the skin thoroughly dry with kitchen paper.',
        'Mix <b>6 g salt</b> with the five-spice and season inside the cavity. Rub the remaining <b>6 g salt</b> over the skin. Sit the duck on a rack over a deep tray.'
      ]],
      ['Day 1 · 16:15','Brush on the first coat',[
        'Stir <b>50 g maltose</b> into <b>100 ml boiling water</b> until dissolved. Stir in the red rice vinegar and dark soy. Divide the lacquer between two clean bowls before brushing the bird.',
        'Brush the skin with a very thin film from the first bowl. Discard the used lacquer and wash the brush. Cover the second bowl and keep it separate.',
        'Set the bird on a rack in a large food-safe box with kitchen paper below the rack. Seal and refrigerate on the bottom shelf at <b>0–5°C</b> for an hour.'
      ]],
      ['Day 1 · 17:15','Apply a second coat',[
        'With a clean brush, apply another fine coat from the reserved bowl. Discard any surplus. Replace damp paper under the rack.',
        'Return the sealed box to the bottom shelf for <b>about 24 hours</b>. Keep the skin clear of both the lid and any drips. Change damp paper as necessary.'
      ]],
      ['Day 2 · 16:00','Make the pancake dough',[
        'Mix <b>200 g flour</b> with <b>¼ tsp salt</b>. Stir in <b>130 ml boiling water</b> with a wooden spoon. When cool enough to touch, knead for <b>8 minutes</b> until supple.',
        'Cover tightly and leave to relax for <b>1 hour</b>. Combine a tablespoon each of sesame and neutral oil in a small bowl.'
      ]],
      ['Day 2 · 17:10','Roll the pancakes in pairs',[
        'Divide the dough into <b>16 equal balls</b>. Flatten them into small discs. Brush the entire top of eight discs with the oil mixture, right out to the edges.',
        'Lay a plain disc on each oiled one. Roll each pair into a <b>16 cm circle</b>, turning it over regularly so the two layers stretch evenly. Keep the other pairs covered.'
      ]],
      ['Day 2 · 17:20','Separate the layers',[
        'Warm a dry frying pan over medium-low heat. Cook each pair for about <b>40 seconds</b>, until small bubbles form. Turn and give the second side roughly <b>30 seconds</b>.',
        'Lift out and let the steam subside before gently peeling the two layers apart. Stack the pancakes under a clean tea towel. Cool promptly, cover and refrigerate until the first service.'
      ],'A few pale freckles are enough. A deeply browned pancake will crack when you roll it.'],
      ['Day 2 · 17:40','Heat the oven',[
        'Set the oven to <b>220°C conventional or 200°C fan</b>. Put a rack over a clean, deep roasting tin. Blot away any beads of moisture from the duck.',
        'Tuck the sliced ginger, star anise and orange loosely into the cavity. Set the duck breast-side up on the rack. Wash your hands and clean the preparation area.'
      ]],
      ['Day 2 · 18:00','Roast at high heat',[
        'Roast on the middle shelf for <b>15 minutes</b>. Check the colour of the wing tips. Cover them with small pieces of foil if they are already dark.'
      ]],
      ['Day 2 · 18:15','Let the fat render',[
        'Turn the oven down to <b>200°C conventional or 180°C fan</b>. Continue roasting for <b>60–80 minutes</b>. Shield any patches that brown too quickly.',
        'While the duck roasts, halve the cucumbers lengthways and scoop out the watery centres. Cut the firm flesh into thin, even batons, keeping a strip of green skin on each where possible. Pat dry and chill. Cut the ginger for the second course into fine slivers.'
      ]],
      ['Day 2 · 19:15','Check the duck',[
        'Probe the thickest parts of both breasts and the inner thighs, away from bone. Each needs to reach <b>75°C for 30 seconds</b>. Give the duck longer if needed and move the remaining stages back.',
        'Lift the cooked duck onto a carving board. Rest <b>uncovered for 15 minutes</b>. Carefully spoon off the clear rendered fat into a heatproof bowl, reserving <b>1 tbsp plus 1 tsp</b>.'
      ]],
      ['Day 2 · 19:30','Set up four warm plates',[
        'Once the duck is resting, put <b>60 g sweet bean paste</b>, the honey, water, light soy, sesame oil and <b>1 tsp rendered duck fat</b> in a small saucepan. Stir over low heat for two minutes until glossy.',
        'Lay out four warm, dry plates in the kitchen. Divide the cucumber into <b>16 small bundles</b>. Have the steamer ready and time the jasmine rice to finish just before the second course.'
      ]],
      ['Day 2 · 19:45','Carve the breasts',[
        'After at least <b>15 minutes of resting</b>, remove and discard the aromatics. Lift the breasts off the bone. Set the legs and carcass aside for the second course.',
        'Slice the breasts thinly across the grain. Divide into <b>16 portions</b>, keeping a strip of crisp skin for every pancake.',
        'Steam the pancakes for <b>2–3 minutes</b> until hot and pliable. Keep them covered in the kitchen, taking out four at a time.'
      ]],
      ['Day 2 · 19:50','Fill and roll all sixteen',[
        'Spread a narrow stripe of sweet bean sauce, about <b>1 tsp</b>, down the middle of each pancake. Leave a finger’s width clear at the bottom.',
        'Lay one bundle of dry cucumber batons along the sauce. Add a portion of duck with the crisp skin facing up, away from the sauce.',
        'Fold the bottom edge up over the filling. Bring one side snugly across and roll towards the other, leaving the top open. Lay each roll seam-side down on its plate.'
      ],'Roll at the last moment. Keep the finished rolls out of the steamer so the skin stays crisp.'],
      ['Day 2 · 20:00','Serve four rolls per person',[
        'Set <b>four finished pancakes on each plate</b> in a neat row, with the duck and cucumber just visible at the open ends. Take the four plates straight to the table.'
      ]],
      ['Day 2 · 20:20','Pick the legs clean',[
        'Remove the remaining meat from the legs and carcass. Discard bones, cartilage and sinew. Cut the meat into tender, bite-sized pieces.',
        'Stir together <b>80 ml stock, 1 tbsp light soy, 1 tbsp Shaoxing wine</b>, the sugar and white pepper. In a separate cup, mix <b>½ tsp cornflour</b> with <b>1 tsp cold water</b>.'
      ]],
      ['Day 2 · 20:25','Glaze the duck and plate the rice',[
        'Heat <b>1 tbsp duck fat</b> in a hot wok. Fry the ginger for <b>30 seconds</b>. Add the boneless duck and toss for a minute.',
        'Pour in the stock mixture and bring to a lively simmer. Stir in just enough of the cornflour mixture for the glaze to cling to the duck. Toss until steaming hot throughout.',
        'Divide the hot jasmine rice between <b>four warm, shallow bowls</b>. Spoon the ginger-glazed duck over the rice, finish each portion with the remaining pan juices and serve immediately.'
      ]]
    ]
  },
  'siu-mai': imperialChoice('siu-mai', ['classic','imperial','truffle'], siuMai),
  'chow-mein': imperialChoice('chow-mein', ['house','chicken','mayfair'], chowMein),
  'singapore-noodles': {
    title:'Singapore vermicelli', heading:'Singapore <i>vermicelli</i>', category:'Hong Kong · 星洲炒米',
    aliases:'Singapore noodles fried mei fun curry rice noodles', duration:'35 min', serves:3,
    intro:'Fine golden rice noodles, char siu, plump king prawns and soft ribbons of omelette. Enough curry to perfume the whole wok and still leave room for the sweetness of the pork.',
    comment:'I have very little interest in establishing whether these are actually from Singapore.',
    credit:'Singapore mei fun technique from The Woks of Life',
    source:'https://thewoksoflife.com/singapore-noodles-mei-fun/',
    alt:'Golden curry vermicelli with pink prawns, thin strips of char siu, egg, peppers and spring onion in a celadon dish.',
    equipment:'Large bowl, colander, kitchen scissors, sharp knife, two small bowls, wok and two spatulas or long chopsticks.',
    note:'Allow 35 minutes with cooked char siu to hand. Check the soaking time on the vermicelli packet before you start. If your wok is small, split everything into two batches.',
    extra:'<p class="menu-link">Making the pork from scratch? Start the <a href="?recipe=char-siu">honey-glazed Ibérico char siu</a> the day before and set aside 150 g for the wok.</p>',
    groups:[
      ['The noodles','180 g|dried rice vermicelli','150 g|cooked char siu, cut into fine strips','150 g|raw king prawns, peeled and deveined','2 large|eggs','1 pinch|fine sea salt for the omelette','3 tbsp|neutral oil'],
      ['Vegetables & aromatics','½|red pepper, finely sliced','½|yellow pepper, finely sliced','½|white onion, finely sliced','80 g|beansprouts','80 g|Chinese cabbage, finely shredded','3|spring onions, sliced diagonally','2 cloves|garlic, minced','10 g|fresh ginger, minced'],
      ['Curry seasoning','1½ tbsp|mild Madras curry powder','¼ tsp|ground turmeric','¼ tsp|ground white pepper','½ tsp|caster sugar','¼ tsp|fine sea salt'],
      ['The sauce','1 tbsp|light soy sauce','1 tbsp|Shaoxing wine','40 ml|chicken stock','1 tsp|toasted sesame oil']
    ],
    phases:{'00:00':'Before you light the wok','00:15':'The omelette & prawns','00:23':'The final stir-fry'},
    recipe:[
      ['00:00','Soften the vermicelli',[
        'Soak or blanch the rice noodles according to the packet, stopping while they still have a little bite. Drain well.',
        'Use kitchen scissors to snip the longest bundles into roughly <b>20 cm lengths</b>. Loosen the strands with your fingers.'
      ]],
      ['00:05','Line up the bowls',[
        'Stir the curry powder, turmeric, white pepper, sugar and <b>¼ tsp salt</b> together in one bowl. Combine the soy, Shaoxing wine, stock and sesame oil in another.',
        'Slice the vegetables and pork finely. Keep the spring onions apart for the finish. Pat the prawns dry and keep them separate from the cooked pork.'
      ]],
      ['00:15','Cut ribbons of egg',[
        'Beat the eggs with a pinch of salt. Heat a little of the oil in the wok and swirl the eggs across the base into a thin omelette.',
        'When just set, turn it out onto a clean board. Roll it up and slice across into narrow ribbons.'
      ]],
      ['00:19','Cook the prawns',[
        'Add <b>1 tbsp oil</b> to the hot wok. Stir-fry the prawns until firm and opaque all the way through. Lift out onto a clean plate.'
      ]],
      ['00:23','Bloom the curry powder',[
        'Fry the white onion, ginger and garlic for <b>30 seconds</b>. Add both peppers and the cabbage. Toss over high heat for another minute.',
        'Push everything up the sides. Add the remaining oil to the centre and stir the curry seasoning through it for <b>15 seconds</b>. Add the noodles as soon as the spices smell fragrant.'
      ]],
      ['00:26','Lift and separate',[
        'Use two spatulas to lift the vermicelli through the spices until the strands turn evenly golden. Pour the sauce in a little at a time, letting the noodles absorb each addition.',
        'Add the <b>150 g cooked char siu</b> and the beansprouts. Toss until the sprouts are cooked and the pork is steaming hot all the way through.'
      ]],
      ['00:33','Fold in the ribbons',[
        'Return the prawns and the omelette to the wok. Lift them gently through the noodles to heat through without breaking the ribbons.',
        'Scatter over the spring onions and serve at once. The strands should fall loosely from the chopsticks, with no liquid left in the wok.'
      ]]
    ]
  },
  'char-siu': {
    title:'Honey-glazed Ibérico char siu', heading:'Honey-glazed <i>Ibérico char siu</i>', category:'Cantonese · 叉燒',
    aliases:'Chinese barbecue roast pork cha siu black garlic char siew 叉烧',duration:'1 hr + overnight', serves:6, clockTimes:true,
    intro:'Marbled pork collar in a red bean curd marinade, roasted on a rack and brushed with successive coats of black garlic, maltose and honey. Save the darkest ends for the person carving.',
    comment:'I’ve included six portions on the assumption that nobody will be standing next to me while I’m carving it.',
    credit:'Inspired by Hakkasan Mayfair’s black garlic Ibérico char siu',
    source:'https://hakkasan.com/mayfair-london/menus/a-la-carte/',
    alt:'Slices of honey-glazed char siu with caramelised ruby edges on a celadon platter, with rice and pak choi.',
    equipment:'Blender or mortar and pestle, lidded dish, small bowl, foil, deep roasting tray, wire rack, saucepan, clean pastry brushes, tongs and a meat thermometer.',
    note:'Marinate for 18–24 hours. Allow about an hour in the kitchen on the second day, plus 10 minutes to rest. Thicker strips may need longer.',
    groups:[
      ['The pork','1.2 kg|boneless Ibérico pork collar or well-marbled pork shoulder'],
      ['The marinade','3 tbsp|hoisin sauce','2 tbsp|light soy sauce','1 tbsp|dark soy sauce','2 tbsp|Shaoxing wine','40 g|soft brown sugar','1 cube|red fermented bean curd, about 20 g','1 tbsp|liquid from the bean curd jar','3 cloves|garlic, crushed','4 cloves|black garlic, mashed','1 tsp|Chinese five-spice powder','½ tsp|ground white pepper','1 tsp|toasted sesame oil'],
      ['The finishing glaze','40 g|maltose','40 g|clear honey','2 tbsp|clean marinade reserved before adding the pork','1 tbsp|hot water','2 cloves|black garlic, mashed']
    ],
    extra:'<details class="bread-notes"><summary>Three uses for the roast</summary><dl><dt>With jasmine rice and pak choi</dt><dd>400 g</dd><dt><a href="?recipe=singapore-noodles">Singapore vermicelli</a></dt><dd>150 g</dd><dt>For a batch of char siu bao</dt><dd>200 g</dd></dl><p>These are suggested shares of the cooked pork. The yield depends on how much fat renders out.</p><p>See also <a href="https://thewoksoflife.com/chinese-bbq-pork-cha-siu/">the roasting technique at The Woks of Life</a>.</p></details>',
    phases:{'Day 1 · 18:00':'The overnight marinade','Day 2 · 17:00':'Roasting the pork','Day 2 · 17:35':'Black garlic & honey'},
    recipe:[
      ['Day 1 · 18:00','Reserve the glaze base',[
        'Blend the hoisin, both soy sauces, Shaoxing wine, sugar, fermented bean curd and its liquid, crushed garlic, <b>4 cloves black garlic</b>, five-spice, white pepper and sesame oil until smooth.',
        'Before any of this touches raw meat, put <b>2 tbsp</b> in a separate clean container. Cover and refrigerate for tomorrow’s glaze.'
      ]],
      ['Day 1 · 18:10','Marinate the collar',[
        'Cut the pork lengthways into long strips approximately <b>5 cm thick</b>. Leave the streaks of fat in place.',
        'Massage the remaining marinade into the pork. Cover and refrigerate for <b>18–24 hours</b> on the bottom shelf. Turn once about halfway through.'
      ]],
      ['Day 2 · 17:00','Set up the roasting tray',[
        'Heat the oven to <b>220°C conventional or 200°C fan</b>. Line a deep tray with foil, add <b>300 ml water</b> and fit a wire rack above the water.',
        'Let the surplus marinade drip off the pork. Discard the used marinade. Space the strips on the rack so the edges can caramelise.'
      ]],
      ['Day 2 · 17:10','Roast and turn',[
        'Roast for <b>15 minutes</b>. Reduce to <b>190°C conventional or 170°C fan</b> and roast for a further <b>20 minutes</b>.',
        'Turn halfway through this second period. If the tray is drying out, carefully add a little more hot water under the rack.'
      ]],
      ['Day 2 · 17:35','Warm the maltose',[
        'In a small pan, combine <b>40 g maltose, 40 g honey</b>, the two tablespoons of reserved clean marinade, hot water and the last two mashed cloves of black garlic.',
        'Stir over low heat until smooth. Set aside a small clean portion for serving before dipping the brush into the glaze.'
      ]],
      ['Day 2 · 17:45','Build the lacquer',[
        'Brush the exposed side of the pork with glaze and roast for <b>5 minutes</b>. Turn, glaze again and give the other side <b>5 minutes</b>.',
        'Repeat as needed until the glaze is deep red and glossy. Check the centre of the thickest strip with a clean probe. Allow <b>75°C for 30 seconds</b> and keep roasting if necessary.',
        'For darker corners, finish briefly under a hot grill, watching constantly. Discard any glaze used for brushing.'
      ]],
      ['Day 2 · 18:00','Rest and carve',[
        'Rest the pork for <b>10 minutes</b>. Reheat the untouched finishing glaze. Slice across the grain about <b>5 mm thick</b> and brush the slices lightly.',
        'Set aside <b>150 g</b> for Singapore vermicelli if you like. Cool reserved portions promptly and refrigerate within two hours. Use within 48 hours or freeze. Reheat once only, until steaming hot throughout.'
      ]]
    ]
  }
})
