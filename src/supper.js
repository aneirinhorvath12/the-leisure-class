const supperGroups = [
  ['Crispy Parmesan potato stacks', '1.1 kg|Osprey or Maris Piper potatoes', '80 g|butter, plus extra for the tin', '100 g|finely grated Parmesan, split 75 g / 25 g', '50 ml|double cream', '2|garlic cloves, crushed', '3 sprigs|thyme, leaves picked', '½ tsp|salt, plus black pepper to taste', '60 g|Gruyère or Comté, cut into 12 squares (optional)'],
  ['Maple & mustard sausages', '12|Cumberland sausages', 'A little|olive oil for the tray', '2 tbsp|maple syrup', '1 tbsp|Dijon mustard', '1 tbsp|wholegrain mustard', '1 tsp|cider vinegar', '2 sprigs|thyme, leaves picked'],
  ['Normandy cider & Dijon cream', '2|banana shallots, finely diced', '30 g|butter', '2|garlic cloves, crushed', '1 sprig|rosemary', '300 ml|dry apple cider', '200 ml|chicken stock', '200 ml|double cream', '1 heaped tbsp|Dijon mustard', '1 tsp|wholegrain mustard', '1 tsp|honey', 'To taste|salt and black pepper', 'A splash|Calvados (optional)'],
  ['Caramelised apples & shallots', '3|Pink Lady apples, skin on', '6|banana shallots, halved lengthways', '40 g|butter', '2 sprigs|thyme and a pinch of salt', '1 tbsp|brown sugar', '1 tbsp|cider vinegar'],
  ['Charred tenderstem & hazelnuts', '350 g|tenderstem broccoli', '50 g|hazelnuts, roughly chopped', '25 g|butter', 'To taste|olive oil and flaky salt', '1|lemon, shared with the apples and sauce']
]
const phases = {
  '00:00':'The potato stacks', '00:26':'Prep for the hob', '00:35':'The sauce & the roast',
  '00:55':'Crisp, caramelise & glaze', '01:13':'The final twelve minutes', '01:25':'To serve'
}
// Elapsed time, title, short instructions, optional cook’s note.
const supperRecipe = [
  ['00:00','Butter the tin & slice the potatoes',[
    'Heat the oven to <b>190°C fan / 210°C conventional</b>. Butter the bases and sides of all 12 muffin cups thoroughly. Line each base with a small circle of baking parchment. Skip the cupcake cases.',
    'Peel <b>1.1 kg potatoes</b>. Set a mandoline to <b>1.5 mm</b> and use the guard. A sharp knife works too. Aim for even slices, no thicker than 2 mm.'
  ],'Leave the slices unrinsed. The starch helps the layers hold together when you lift them out.'],
  ['00:12','Build twelve stacks',[
    'Melt <b>80 g butter</b>. Mix with <b>75 g Parmesan</b>, 50 ml double cream, 2 crushed garlic cloves, the leaves of 3 thyme sprigs, ½ tsp salt and black pepper.',
    'Separate the slices with your fingers as you toss them through the mixture. Each slice needs a thin coating.',
    'Layer the rounds tightly in the tin. Press down firmly, then build each stack to <b>1 cm above the rim</b>. The potatoes shrink as they cook.'
  ],'For a molten centre, hide a small square of Gruyère or Comté halfway up each stack. Keep it away from the edges.'],
  ['00:25','Bake under foil',[
    'Cover the tin tightly with foil. Bake on the upper-middle shelf for <b>30 minutes</b>. Set a timer for 00:55.',
    'Check the sausage packet now. Count back from <b>01:20</b> to choose the start time. This schedule allows 32 minutes.'
  ],'If the potatoes go in late, move the rest of the timings back by the same amount.'],
  ['00:26','Separate the two lots of shallots',[
    '<b>For the sauce</b> · Finely dice 2 shallots and crush 2 garlic cloves. Measure the cider, stock and cream into separate jugs.',
    '<b>For the apples</b> · Peel the other 6 shallots and halve lengthways, keeping the roots intact. Core 3 apples and cut each into 8 skin-on wedges. Toss with a squeeze of lemon.',
    '<b>For the greens</b> · Roughly chop 50 g hazelnuts. Wash the tenderstem and set aside.'
  ]],
  ['00:32','Mix the maple glaze',[
    'Stir together <b>2 tbsp maple syrup</b>, 1 tbsp each of Dijon and wholegrain mustard, 1 tsp cider vinegar and the leaves of 2 thyme sprigs.',
    'Lightly oil a baking tray. Space out the <b>12 sausages</b> so they can brown evenly. Wash your hands.'
  ],'Keep the glaze aside until the last 10–12 minutes. Maple syrup catches quickly in a hot oven.'],
  ['00:35','Soften the diced shallots',[
    'Melt <b>30 g butter</b> in a saucepan over medium-low heat. Add the 2 diced shallots and a pinch of salt.',
    'Cook gently for <b>5–7 minutes</b>, until soft and translucent. Keep them pale for the cream sauce.'
  ]],
  ['00:42','Reduce the cider',[
    'Stir in the 2 crushed garlic cloves and rosemary sprig for <b>30 seconds</b>. If using Calvados, take the pan off the heat, add a splash, then return it to the hob and let it bubble briefly.',
    'Pour in <b>300 ml dry cider</b>. Bubble over medium-high heat until about <b>100 ml</b> remains. Allow 8–12 minutes.'
  ],'Use the volume as your guide. A wide pan will reduce the cider faster than a narrow one.'],
  ['00:48','Roast the sausages',[
    'Slide the tray onto the shelf below the potatoes. Set a <b>20-minute timer</b> to remind you to turn and glaze them. Adjust for the cooking time on the packet.'
  ]],
  ['00:50','Brown the halved shallots',[
    'Melt <b>40 g butter</b> in a wide frying pan over medium-low heat. Lay the 12 shallot halves cut-side down with 2 sprigs of thyme and a pinch of salt.',
    'Leave them undisturbed for <b>8 minutes</b> to develop a deep golden face.'
  ]],
  ['00:53','Reduce the stock',[
    'Once the cider is down to 100 ml, add <b>200 ml chicken stock</b>. Bubble for <b>8–10 minutes</b>, until the combined liquid has reduced by half to about 150 ml.'
  ]],
  ['00:55','Uncover the potatoes',[
    'Lift the foil away carefully. Press each stack gently with the back of a spoon and scatter the remaining <b>25 g Parmesan</b> over the tops.',
    'Return to the oven uncovered for <b>20–25 minutes</b>. Look for deep golden tops and crisp, curling edges.'
  ]],
  ['00:58','Caramelise the Pink Ladies',[
    'Turn the shallots over. Nestle the apple wedges between them and sprinkle with <b>1 tbsp brown sugar</b>.',
    'Cook over medium heat for <b>8–10 minutes</b>. Turn the wedges gently as the cut faces caramelise.'
  ],'Keep a little bite in the apples. If they soften before the shallots, lift them out and return them for the vinegar glaze.'],
  ['01:02','Finish the Normandy cream',[
    'Once the stock has reduced, lift out the rosemary and lower the heat. Stir in <b>200 ml double cream</b>, 1 generous tbsp Dijon, 1 tsp wholegrain mustard, 1 tsp honey and black pepper.',
    'Simmer gently for <b>5–8 minutes</b>, then keep warm on low.'
  ],'Dip in a spoon. The sauce is ready when you can draw a clean line through the coating on the back.'],
  ['01:06','Toast the hazelnuts',[
    'Bring a saucepan of salted water to the boil for the broccoli.',
    'In a second, dry frying pan, toast <b>50 g chopped hazelnuts</b> over medium heat for <b>2–3 minutes</b>. Toss often and tip into a bowl as soon as they smell nutty.'
  ]],
  ['01:08','Glaze the sausages',[
    'Turn the sausages and brush with the maple and mustard glaze. Roast for the final <b>10–12 minutes</b>, watching for a glossy, burnished finish.'
  ]],
  ['01:10','Sharpen the apples',[
    'Add <b>1 tbsp cider vinegar</b> to the apples and shallots. Bubble for a minute, turning to coat.',
    'If the shallots are still firm, lift out the apples, add a splash of water and cover for a few minutes. Reunite them and keep warm.'
  ]],
  ['01:13','Blanch the tenderstem',[
    'Test a potato stack with a knife. If the middle is still firm, allow a few extra minutes before starting the greens.',
    'Blanch <b>350 g tenderstem</b> in the boiling salted water for <b>2 minutes</b>. Drain and pat dry so the stems char in the pan.'
  ]],
  ['01:15','Char & dress the greens',[
    'Heat a little olive oil in the hazelnut pan over high heat. Char the tenderstem for <b>90 seconds</b>, turn and cook for another minute.',
    'Lower the heat. Toss with <b>25 g butter</b>, the toasted hazelnuts, lemon zest, a squeeze of juice and flaky salt.'
  ]],
  ['01:18','Balance the sauce',[
    'Warm four plates. Taste the cider cream. If it tastes sweet, add lemon a few drops at a time. If it has thickened too far, loosen it with a splash of water.',
    'Leave the final seasoning until you’ve added the roasting juices.'
  ]],
  ['01:20','Rest the stacks & collect the juices',[
    '<b>Potatoes</b> · A knife should glide through the centre. Rest in the tin for <b>5 minutes</b> so the layers settle.',
    '<b>Sausages</b> · Check the thickest centres reach <b>75°C for 30 seconds</b>. Give them longer if needed.',
    '<b>Sauce</b> · Once the sausages are cooked, stir a spoonful of the hot roasting juices into the cider cream, leaving excess fat behind. Bring back to a simmer, taste and season.'
  ]],
  ['01:25','Plate on warm china',[
    'Spoon a pool of <b>Normandy cider cream</b> just off-centre on each plate. Lay three glazed sausages across it.',
    'Ease a small knife around the potato stacks, lift with a spoon and remove any parchment. Sit <b>three stacks</b> on the dry side of each plate to keep the edges crisp.',
    'Tuck the apples and shallots around the sausages. Lay the charred tenderstem alongside and scatter over any hazelnuts left in the pan.',
    'Bring the remaining warm sauce to the table in a <b>silver gravy boat</b>.'
  ]]
]

const supper = {
  favourite:true,
  title:'Cumberland sausages à la Savoyarde', heading:'Cumberland<br>sausages <i>à la Savoyarde</i>',
  category:'Main course', duration:'1 hr 25 min', serves:4,
  intro:'Crisp Parmesan potato stacks, caramelised apples and shallots, charred tenderstem and a generous pour of Normandy cider cream.',
  comment:'December at Les Airelles, except the pork is from Sainsbury’s in Esher.',
  alt:'Glazed Cumberland sausages with cider cream, layered potatoes, apple and tenderstem broccoli',
  equipment:'<b>Oven</b> · 12-hole muffin tin, baking parchment, foil, roasting tray and pastry brush.<br><br><b>Prep</b> · Mixing bowl, grater, sharp knife or mandoline with guard.<br><br><b>Hob</b> · Two frying pans, two saucepans and a food thermometer.',
  note:'Times are <b>hours and minutes</b> from the moment you start. The potatoes set the pace. Allow extra time if slicing by hand.',
  groups:supperGroups, phases, recipe:supperRecipe
}
