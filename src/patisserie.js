const patisserie = {
  'croissant-au-beurre': {
    title:'Le Croissant au Beurre', heading:'Le Croissant <i>au Beurre</i>',
    category:'La Vie en Rose · French viennoiserie', duration:'About 39 hours', yieldLabel:'Makes 12 large croissants',
    intro:'Friday evening to Sunday breakfast. Two cold rests, twelve layers of French butter and a fine shower of golden pastry all over the Sunday papers.',
    comment:'The French have spent several hundred years establishing the appropriate relationship between flour and butter. I see very little reason to revisit their conclusions.',
    alt:'Golden all-butter croissants with an open honeycomb crumb',
    equipment:'Stand mixer with dough hook, digital scales, thermometer, rolling pin, metal ruler, parchment, sharp knife, soft brush, sieve, two large baking trays and a wire rack.',
    clockTimes:true,
    note:'Allow 3–4 hours of hands-on work. The clock times are a weekend plan. Follow the feel of the butter and the rise of the dough, even if breakfast runs late.',
    phases:{'Fri · 18:00':'Friday evening · The détrempe','Sat · 09:00':'Saturday · Lamination','Sat · 18:00':'Saturday evening · Shaping','Sun · 06:00':'Sunday · Proof & bake'},
    groups:[
      ['The détrempe','300 g|strong French T45 flour (gruau)','200 g|French T55 flour','140 g|cold whole milk','120 g|cold water','60 g|caster sugar','10 g|fine sea salt','18 g|fresh baker’s yeast','50 g|softened unsalted French butter'],
      ['The tourage','250 g|unsalted French lamination butter, ideally 84% butterfat, from Charentes-Poitou or Isigny Sainte-Mère'],
      ['The dorure','1|whole egg','1|egg yolk','15 ml|double cream','Tiny pinch|fine salt']
    ],
    extra:`<details class="bread-notes"><summary>Target specification</summary><dl><dt>Exterior</dt><dd>Burnished gold</dd><dt>Interior</dt><dd>Open honeycomb</dd><dt>Crispness</dt><dd>10/10</dd><dt>Butter intensity</dt><dd>10/10</dd><dt>Sweetness</dt><dd>3/10</dd><dt>Structural integrity during consumption</dt><dd>2/10</dd><dt>Margarine content</dt><dd>0%</dd></dl></details>`,
    recipe:[
      ['Fri · 18:00','Make the dough',[
        'Dissolve the fresh yeast in the cold milk and water. Combine both flours, sugar and salt in the mixer. Pour in the liquids and mix on low for <b>4 minutes</b>.',
        'Gradually work in the 50 g softened butter. Knead for <b>5–7 minutes</b> to moderate gluten development. The dough should be smooth, elastic and about <b>22–24°C</b>.'
      ],'You want to be able to roll it out tomorrow without a prolonged diplomatic negotiation.'],
      ['Fri · 18:20','Begin fermentation',[
        'Cover and rest at room temperature for <b>30 minutes</b>. Gently press out excess gas and shape into a neat 20 × 30 cm rectangle.',
        'Wrap well and refrigerate overnight at about <b>4°C</b>.'
      ]],
      ['Fri · 19:00','Prepare the butter block',[
        'Fold parchment into a <b>20 × 20 cm</b> envelope around the 250 g lamination butter. Tap gently with a rolling pin and roll evenly into every corner. Refrigerate overnight.'
      ]],
      ['Sat · 09:00','Enclose the butter',[
        'Temper the butter until it bends without cracking or feeling oily, around <b>14–16°C</b>. Aim for the same resistance as the cold dough.',
        'Roll the dough to 20 × 40 cm. Unwrap the butter and centre it on the dough. Fold the exposed ends over it to meet in the middle. Seal the seam to make a 20 cm square.'
      ]],
      ['Sat · 09:20','Tour double · the book fold',[
        'Press gently along the parcel with the pin, then roll to <b>20 × 60 cm</b>. Keep the sides straight and brush away loose flour.',
        'Bring the short ends in to meet slightly off-centre. Fold the parcel in half like a book. Wrap and chill for <b>45–60 minutes</b>.'
      ],'If the butter starts smearing, stop and chill. If it fractures, let it soften for a few minutes before rolling again.'],
      ['Sat · 10:30','Tour simple · the letter fold',[
        'Turn the dough a quarter turn. Roll to 20 × 60 cm again. Brush off excess flour. Fold the bottom third up and the top third down over it.',
        'You now have <b>12 butter layers</b>. Wrap and refrigerate for at least 2 hours. I leave it until the evening so the shaped croissants spend less time proofing overnight.'
      ]],
      ['Sat · 18:00','Roll the final sheet',[
        'Roll to about <b>3.5–4 mm</b> thick, aiming for a sheet roughly 65 × 38 cm. Rest in the fridge for 20–30 minutes if the dough springs back or the butter softens.',
        'Trim the edges with a sharp knife to expose the layers. Measure the long edge and divide by 6½ to get the width of each base, about 10 cm.'
      ]],
      ['Sat · 18:30','Cut twelve triangles',[
        'Mark six full bases along one long edge, starting at the left corner. On the opposite edge start half a base in, then mark six more bases.',
        'Cut diagonally between alternating marks to make twelve triangles and two small end scraps. Cut a <b>1 cm</b> slit in the centre of each base.'
      ]],
      ['Sat · 18:45','Shape and chill',[
        'Gently lengthen each triangle. Roll from base to tip in three or four turns without compressing the layers.',
        'Space six per lined tray with the tips underneath. Cover loosely but thoroughly and refrigerate overnight at 4°C.'
      ]],
      ['Sun · 06:00','The final proof',[
        'Check how far they rose overnight. Proof covered at <b>24–26°C</b> until the layers visibly separate and the croissants wobble when you nudge the tray. Allow roughly 2½–4 hours, less if already well risen.',
        'Preheat the oven to <b>200°C conventional or 180°C fan</b> about 30 minutes before they look ready.'
      ],'Excess heat melts the butter into the dough. A warm kitchen is quite sufficient.'],
      ['Sun · 08:30 onwards','Brush on the dorure',[
        'Once the croissants are fully proofed, whisk the egg, yolk, cream and salt. Pass through a fine sieve.',
        'Brush a thin coat over the upper surfaces. Keep the glaze away from the exposed cut edges so the layers can open freely.'
      ]],
      ['Sun · Once glazed','Bake and cool',[
        'Bake for <b>18–23 minutes</b> until deeply and evenly golden, including the folds. Cool on a wire rack for <b>at least 20 minutes</b> before opening one.',
        'Serve with homemade raspberry preserves, excellent salted butter and a pot of jasmine tea.'
      ]]
    ]
  },
  'tarte-aux-framboises': {
    title:'Tarte aux Framboises',heading:'Tarte aux <i>Framboises</i>',
    category:'La Vie en Rose · French pâtisserie', duration:'About 24 hours', yieldLabel:'24 cm · Serves 8',
    intro:'A crisp pâte sucrée, baked almond cream, sharp raspberry confit and Madagascan vanilla crème diplomate. Every fresh raspberry gets its own little drop of confit. Entirely alcohol-free.',
    comment:'I have never understood why someone would go to the considerable trouble of producing an exceptionally beautiful raspberry tart, only to pour alcohol into it at the last possible moment.',
    alt:'A golden French raspberry tart covered in concentric rings of fresh raspberries filled with glossy confit',
    equipment:'Digital scales, thermometer, mixer with paddle, rolling pin, parchment, 24 cm tart ring 2.5–3 cm deep, baking mat and tray, baking beans, saucepan, whisk, sieve, shallow dishes, piping bags and a small palette knife.',
    clockTimes:true,
    note:'Allow about 2½ hours of active work across two days. Start the afternoon before serving. Use vanilla straight from the pod, with no alcoholic extracts or liqueurs.',
    phases:{'Day 1 · 16:00':'Day one · The foundations','Day 2 · 10:00':'Day two · The tart shell','Day 2 · 11:45':'Crème diplomate','Day 2 · 12:30':'Assembly & decoration'},
    groups:[
      ['Pâte sucrée','150 g|soft unsalted French butter','95 g|icing sugar','30 g|finely ground blanched almonds','1 g|fine sea salt','½|Madagascan vanilla pod','55 g|beaten whole egg','250 g|French T55 flour'],
      ['Crème d’amande','50 g|soft unsalted butter','50 g|caster sugar','50 g|finely ground blanched almonds','50 g|beaten egg','5 g|plain flour','¼|unwaxed lemon, finely grated zest only'],
      ['Raspberry confit','200 g|fresh raspberries','35 g|caster sugar','3 g|pectin NH','8 g|fresh lemon juice'],
      ['Crème diplomate','250 ml|whole milk','1|plump Madagascan vanilla pod','50 g|egg yolks','45 g|caster sugar','22 g|cornflour','20 g|unsalted butter','3 g|powdered gelatine, about 200 bloom','15 g|cold water','150 ml|cold double cream'],
      ['The crown','600–700 g|fresh raspberries of similar size','20 g|icing sugar, optional','A few|tiny mint leaves, optional']
    ],
    extra:`<details class="bread-notes"><summary>The cross-section</summary><dl><dt>Confit-filled raspberries</dt><dd>20 mm</dd><dt>Vanilla crème diplomate</dt><dd>10 mm</dd><dt>Raspberry confit</dt><dd>3 mm</dd><dt>Baked almond cream</dt><dd>5 mm</dd><dt>Pâte sucrée</dt><dd>3 mm</dd></dl></details>
    <details class="bread-notes"><summary>Target specification</summary><dl><dt>Raspberry intensity</dt><dd>10/10</dd><dt>Vanilla intensity</dt><dd>8/10</dd><dt>Sweetness</dt><dd>6/10</dd><dt>Tartness</dt><dd>7/10</dd><dt>Pastry delicacy</dt><dd>10/10</dd><dt>Visual perfection</dt><dd>10/10</dd><dt>Alcohol</dt><dd>0%</dd></dl></details>`,
    recipe:[
      ['Day 1 · 16:00','Make the pâte sucrée',[
        'Scrape the seeds from half a vanilla pod. Paddle gently with 150 g butter, icing sugar, 30 g ground almonds and salt. Keep the mixture dense and smooth.',
        'Gradually beat in 55 g egg. Add the T55 flour and stop as soon as the dough comes together.',
        'Roll between parchment sheets to <b>2.5–3 mm</b>. Refrigerate flat overnight. There is extra pastry for trimming.'
      ]],
      ['Day 1 · 16:25','Cook the raspberry confit',[
        'Crush 200 g raspberries in a saucepan. Mix the pectin NH thoroughly with the 35 g sugar to prevent lumps.',
        'Warm the berries to <b>40°C</b>. Whisk in the sugar mixture gradually. Bring to a full boil and whisk continuously for <b>1 minute</b>.',
        'Off the heat, stir in the lemon juice. Press through a fine sieve for a smooth confit that will pipe easily. Cover and chill overnight.'
      ]],
      ['Day 1 · 16:45','Infuse the milk',[
        'Split the whole vanilla pod lengthways. Add the seeds and scraped pod to the milk. Heat to just below a simmer.',
        'Remove from the heat, cover and infuse for <b>30 minutes</b>. Cool promptly and refrigerate overnight with the pod.'
      ]],
      ['Day 2 · 10:00','Line the ring',[
        'Set the tart ring on a baking mat on a tray. Cut a disc for the base and strips for the sides. Press the joins together gently, without stretching the dough.',
        'Trim the rim level. Freeze for <b>30 minutes</b> and preheat the oven to <b>160°C fan or 180°C conventional</b>.'
      ]],
      ['Day 2 · 10:20','Make the crème d’amande',[
        'Gently mix 50 g softened butter with 50 g sugar. Stir in 50 g ground almonds and gradually incorporate 50 g beaten egg.',
        'Fold in the plain flour and lemon zest. Avoid whipping air into the cream.'
      ]],
      ['Day 2 · 10:45','Blind bake',[
        'Line the frozen shell with parchment and fill with baking beans. Bake for <b>18 minutes</b>.',
        'Lift out the beans and parchment. Bake for a further <b>5–8 minutes</b> until dry and pale gold. Leave the oven on.'
      ]],
      ['Day 2 · 11:10','Bake the almond layer',[
        'Spread a thin, even layer of almond cream over the partially baked base. Bake for <b>15–20 minutes</b> until lightly golden and set throughout.',
        'Cool completely on a rack. Carefully lift off the ring and move the tart to its serving plate.'
      ]],
      ['Day 2 · 11:45','Cook the vanilla pastry cream',[
        'Sprinkle the gelatine over 15 g cold water and leave to bloom. Remove the pod from the infused milk and bring the milk to a gentle simmer.',
        'Whisk the yolks, 45 g sugar and cornflour until smooth. Gradually whisk in half the hot milk, then return everything to the pan.',
        'Whisk constantly over medium heat. Once bubbling, cook for <b>1 minute</b>, still whisking. Take off the heat and whisk in the bloomed gelatine and 20 g butter.'
      ]],
      ['Day 2 · 12:00','Finish the crème diplomate',[
        'Spread the pastry cream in a shallow dish and cover directly against its surface. Cool to about <b>25°C</b>. Whisk briefly until smooth.',
        'Whip the cold double cream to soft peaks. Fold into the pastry cream in three additions. Assemble immediately.'
      ]],
      ['Day 2 · 12:30','Build the layers',[
        'Stir the confit until smooth and reserve a few tablespoons in a small piping bag. Spread a thin layer over the cold almond cream.',
        'Pipe the crème diplomate over it, stopping just below the rim. Smooth with a palette knife. Refrigerate for <b>2 hours</b> to set.'
      ]],
      ['Day 2 · 14:30','Crown the tart',[
        'Choose dry raspberries of similar height and diameter. Starting at the outside, arrange them in close concentric circles with the <b>hollow ends facing up</b>.',
        'Snip a tiny opening in the bag and pipe a jewel of confit into each raspberry. Every single one.'
      ],'Buy more raspberries than you need. Quality control is an excellent excuse to eat the remainder.'],
      ['Day 2 · 15:15','The finishing touches',[
        'Chill for at least <b>30 minutes</b>. If you like, dust the pastry rim with a little icing sugar and add a few tiny mint leaves. Keep the glossy centres clear.',
        'Slice with a sharp knife, wiping the blade between cuts. Keep the tart refrigerated until serving.'
      ]]
    ]
  }
}
