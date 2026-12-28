const breakfasts = {
  'sunny-side-up': {
    comment: 'Yes, you’ve just followed a link in my Instagram bio to a fried egg.',
    title: 'Sunny-side-up egg', heading: 'Sunny-side-up <i>egg</i>',
    intro: 'Spoon the hot butter over the white, leaving the yolk bright and runny. A slice of buttered sourdough catches every drop.',
    duration: '5 min', equipment: 'Small non-stick frying pan, cup, spoon, spatula and a lid.',
    alt: 'Sunny-side-up egg with chives on sourdough',
    groups: [
      ['For the pan', '1 large egg', '10 g unsalted butter', 'Salt and black pepper'],
      ['To serve, optional', '1 slice of sourdough', 'A little extra butter', 'A few chives']
    ],
    note: 'Times are in minutes and seconds. Watch the white around the yolk.',
    recipe: [
      ['00:00','Get the toast ready','If serving with sourdough, put it on to toast. Crack the egg into a small cup so you can slide it into the pan without breaking the yolk.'],
      ['01:00','Melt the butter','Set a small pan over a medium-low heat, about 3–4 out of 9. Add 10 g butter and swirl to coat the base. For a nuttier flavour, let the butter turn hazelnut brown and take the pan off the heat briefly.'],
      ['02:00','Slide in the egg','Hold the cup close to the pan and tip the egg in gently. Leave it for about 2 minutes. The white should set quietly from the edges inwards. Butter the toast.'],
      ['04:00','Baste the white','Tilt the pan and spoon the pooled butter over any translucent patches of white. Keep the butter off the yolk. If the white near the yolk is still clear, cover for 15–30 seconds.'],
      ['04:45','Serve straight away','Once the white is opaque and the yolk still wobbles, slide a spatula under the egg and lift it onto the toast or a warm plate. Season and snip over the chives.']
    ]
  },
  'scrambled-eggs': {
    favourite: true,
    comment: 'I did try them without the venison. Perfectly pleasant, if you’re between estates.',
    title: 'Soft scrambled eggs', heading: 'Soft scrambled <i>eggs</i>',
    intro: 'Stop when the folds hold their shape and still glisten. For the Anglo-Austrian brunch, finish with a few slices of venison salami.',
    duration: '5–7 min', equipment: 'Bowl, fork, small non-stick frying pan and a silicone spatula.',
    alt: 'Soft scrambled eggs with chives and venison salami',
    groups: [
      ['Scrambled eggs', '3 eggs', '10 g butter', 'Salt and black pepper'],
      ['Optional additions', '20–30 g thinly sliced venison salami', '1 tsp crème fraîche', 'A few chives', '2–3 tbsp sauerkraut, drained']
    ],
    note: 'Times are in minutes and seconds. If you skip the salami, go straight from beating the eggs to warming the butter.',
    recipe: [
      ['00:00','Beat the eggs','Crack 3 eggs into a bowl. Add a pinch of salt and beat with a fork until the yolks and whites blend together. Leave out the milk.'],
      ['01:00','Warm the salami, if using','Melt a little of the butter in the pan. Fry the salami for just 30–60 seconds, then lift it onto a plate so it stays tender. Pour off any excess fat and let the pan cool briefly.'],
      ['02:00','Start the eggs','Melt the remaining butter over medium-low heat. When it foams gently, pour in the eggs. Wait until a thin layer just begins to set against the pan.'],
      ['02:30','Fold gently','Sweep the spatula across the base and around the edges, letting the liquid egg flow into the gaps. Allow 2–4 minutes in total. For firmer folds, pause for 5–10 seconds between sweeps.'],
      ['05:00','Catch the soft folds','Take the pan off the heat as soon as the eggs mound softly on the spatula and still look glossy. They’ll firm up a little on the plate. Fold in the crème fraîche if using, season with pepper and finish with chives and the warm salami. If you like, serve the sauerkraut cold on the side.']
    ]
  },
  'rosti': {
    comment: 'The Austrian half of me insists on sauerkraut for breakfast. The British half apologises when you open the fridge.',
    title: 'Potato rösti with fried egg', heading: 'Potato rösti <i>with fried egg</i>',
    intro: 'A crisp potato cake topped with buttery mushrooms and a fried egg. Serve the sauerkraut cold on the side so the rösti keeps its crunch.',
    duration: '25 min', equipment: 'Box grater, clean tea towel, two frying pans, spatula and a plate for turning the rösti.',
    alt: 'Potato rösti topped with mushrooms and a fried egg, with sauerkraut alongside',
    groups: [
      ['Potato rösti', '1 large potato', 'A little neutral oil', 'Salt and black pepper'],
      ['To finish', '100–150 g mushrooms', 'Butter for frying', '1–2 eggs', '2–3 tbsp sauerkraut']
    ],
    note: 'Times are in minutes and seconds. Start the mushrooms when you turn the rösti.',
    recipe: [
      ['00:00','Squeeze the potato dry','Coarsely grate the potato onto a clean tea towel. Gather up the corners and twist tightly over the sink to squeeze out as much moisture as possible. Season the shreds just before frying.'],
      ['05:00','Build the crust','Heat a thin film of oil in a small frying pan over medium heat. Spread the potato into a thin, even round and press lightly. Fry undisturbed for 5–7 minutes until golden underneath. Meanwhile, slice the mushrooms.'],
      ['12:00','Turn the rösti','Slide the rösti onto a plate. Invert the pan over the plate and turn them together, holding the plate firmly. Cook the second side for another 5–7 minutes until crisp and cooked through.'],
      ['12:30','Brown the mushrooms','Melt a knob of butter in a second pan. Spread the mushrooms in a single layer and fry until golden and the liquid has evaporated. Season and transfer to a warm plate.'],
      ['19:00','Fry the eggs','Transfer the rösti to a warm plate. Lower the heat under the mushroom pan and add a little more butter. Crack in the eggs and fry gently until the whites set and the yolks still wobble.'],
      ['23:00','Assemble','Pile the mushrooms onto the rösti and slide the eggs on top. Finish with black pepper and spoon the cold, drained sauerkraut alongside.']
    ]
  }
}

breakfasts['heirloom-tomato-goats-cheese-frittata'] = {
  title:'Heirloom tomato & goat’s cheese frittata',
  heading:'Heirloom tomato &amp; goat’s cheese <i>frittata</i>',
  aliases:"goat cheese goats cheese goat's cheese",
  category:'Breakfast & brunch', serves:2, duration:'35 min',
  comment:'I cooked so you guys clean up',
  intro:'A very leisurely Sunday breakfast. Soft, buttery eggs, sweet roasted heirloom tomatoes, little pockets of melting goat’s cheese and three generous spoonfuls of cold lemon crème fraîche.',
  alt:'Heirloom tomato and goat’s cheese frittata with basil and lemon crème fraîche',
  equipment:'Lined baking tray, 20 cm ovenproof non-stick frying pan, two bowls, fine grater, whisk and silicone spatula.',
  groups:[
    ['Roasted tomatoes','250 g|mixed red, yellow and deep purple heirloom tomatoes','1 tbsp|extra virgin olive oil','½ tsp|fresh thyme leaves','To taste|sea salt and freshly ground black pepper'],
    ['Frittata','5 large|free-range eggs','2 tbsp|double cream','15 g|finely grated Parmigiano Reggiano (Parmesan)','15 g|unsalted butter','1|banana shallot, finely sliced','1 small|garlic clove, finely grated','75 g|soft rindless goat’s cheese','A handful|of fresh basil, reserving the smallest leaves to finish'],
    ['Lemon crème fraîche','75 g|full-fat crème fraîche','½ lemon|finely grated zest','½ tsp|fresh lemon juice','1 tbsp|finely chopped chives','A pinch|of sea salt'],
    ['To finish','A drizzle|extra virgin olive oil','To taste|flaky sea salt and freshly cracked black pepper']
  ],
  note:'10 min prep, 25 min cooking. Start with the oven at 200°C (180°C fan). Make the topping and soften the shallot while the tomatoes roast. Timings are minutes and seconds.',
  phases:{'00:00':'Tomatoes & lemon crème fraîche','08:00':'The frittata','32:00':'To finish'},
  recipe:[
    ['00:00','Roast the tomatoes',[
      'Cut larger tomatoes into 1 cm rounds and halve the smaller ones. Lay them in a single layer on the lined tray, cut sides up. Drizzle with olive oil and scatter over the thyme, salt and pepper.',
      'Roast for 15–18 minutes, until the edges start to caramelise and the slices still hold their shape. Leave any excess juice on the tray.'
    ]],
    ['04:00','Chill the lemon crème fraîche',[
      'Stir the lemon zest, juice, chives and a pinch of salt into the crème fraîche. It should hold a rounded spoonful. Refrigerate until serving.'
    ]],
    ['08:00','Whisk the eggs',[
      'Gently whisk the eggs with the double cream, Parmesan, a little salt and plenty of black pepper. Stop as soon as the yolks and whites blend together, before the mixture turns frothy.'
    ]],
    ['12:00','Soften the shallot',[
      'Melt the butter in the frying pan over medium-low heat. Soften the sliced shallot for 5–6 minutes until translucent. Add the garlic and cook for another 30 seconds.',
      'When the tomatoes are ready, take them out and turn the oven down to 180°C (160°C fan).'
    ]],
    ['19:00','Assemble the frittata',[
      'Pour the eggs into the pan. For 45 seconds, gently draw the setting edges towards the centre with a silicone spatula.',
      'Crumble over half the goat’s cheese and tear in a few basil leaves. Arrange the tomatoes on top, alternating colours, and tuck the remaining cheese into the gaps. Leave undisturbed for 2 minutes, until the edges begin to set.'
    ]],
    ['22:00','Finish in the oven',[
      'Transfer the pan to the oven for 7–10 minutes. The centre should have a delicate wobble with no liquid egg on the surface. Lift the pan out with an oven glove and leave the frittata to rest for 3 minutes.'
    ]],
    ['32:00','Dress and serve',[
      'Slide the frittata onto a warm plate. Add three generous spoonfuls of the cold lemon crème fraîche, then the small basil leaves, a fine drizzle of olive oil, flaky salt and cracked black pepper.',
      'Serve immediately with a thin slice of grilled sourdough and a chilled glass of blood orange juice.'
    ]]
  ]
}
