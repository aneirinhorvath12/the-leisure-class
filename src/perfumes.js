function perfumeReviews(){
  const bottles=[
    ['parade','Celine','Parade','Bergamot · Neroli · Vetiver · Musk · Oakmoss','Peak Hedi Slimane. My signature scent. Very poor longevity, though that’s somewhat forgiven for the ability to spray it on every five minutes without it ever becoming offensive.'],
    ['vert-malachite','Armani Privé','Vert Malachite','White lily · Jasmine sambac · Ylang-ylang','Awesome.'],
    ['patchouli-ardent','Guerlain','Patchouli Ardent','Patchouli · Rose · Leather · Musk','Reminds me of the biting cold in the nice arrondissements of Paris in winter. Love.'],
    ['italica','Xerjoff','Italica','Almond · Milk · Saffron · Toffee · Vanilla · Sandalwood','Awful.'],
    ['fables-d-orient','L’Artisan Parfumeur','Fables d’Orient','Nutmeg · Heliotrope · Iris · Tonka bean · Musk','Amazing, amazing, amazing, amazing. The closest thing I have to a second signature scent.'],
    ['un-jardin-en-mediterranee','Hermès','Un Jardin en Méditerranée','Fig tree · Green lentisk · Oleander','Lovely, but I hardly ever use it.'],
    ['noir-extreme','Tom Ford','Noir Extreme','Kulfi · Rose · Jasmine · Orange blossom · Amber','Amazing, but poor longevity for what it is.'],
    ['althair','Parfums de Marly','Althaïr','Bergamot · Orange blossom · Cinnamon · Bourbon vanilla · Praline','Okay. A good clubbing fragrance. Wouldn’t repurchase.'],
    ['ralphs-club','Ralph Lauren','Ralph’s Club','Lavandin · Clary sage · Virginia cedarwood · Vetiver','Best cheapish perfume here. Not great longevity, but pretty awesome.'],
    ['premier-figuier','L’Artisan Parfumeur','Premier Figuier','Fig leaf · Ripe fig · Cedarwood','So, so, so, so beautiful. Much like Un Jardin, I hardly ever wear it. The eau de parfum is better.'],
    ['homme-intense','Dior','Homme Intense','Iris · Amber · Cedarwood','Ehhhh. Can be awesome, can be offensive. I can never figure out which.'],
    ['tuscan-leather','Tom Ford','Tuscan Leather','Saffron · Raspberry · Thyme · Leather · Black suede','Should have bought Oud Wood. Good, though.'],
    ['terre-d-hermes','Hermès','Terre d’Hermès','Grapefruit · Flint · Cedarwood','Boring, but good as an aftershave.'],
    ['le-beau','Jean Paul Gaultier','Le Beau','Bergamot · Coconut wood · Tonka bean','Coconut I like if I’m in Hawaii which I’ve never been to'],
    ['y','Yves Saint Laurent','Y','Sage · Geranium · Woods','Boring af.'],
    ['l-air-de-panache','Zara · Seoul','L’Air de Panache','Pepper · Hazelnut · Amber','I renamed it L’Air de Panache after watching The Grand Budapest Hotel. It’s now a staple of my collection. One of the most brilliant and fresh perfumes I have ever encountered. Lasts all of two minutes.']
  ]
  const collections=[
    ['permanent','The Permanent Collection',['parade','fables-d-orient']],
    ['winter','Winter in the 7ᵉ',['patchouli-ardent','noir-extreme','homme-intense']],
    ['summer','The Italian Summer',['premier-figuier','un-jardin-en-mediterranee','vert-malachite']],
    ['midnight','After Midnight',['althair','ralphs-club','le-beau']],
    ['country','The Country Gentleman',['tuscan-leather','terre-d-hermes']],
    ['regrets','The Department of Regrettable Acquisitions',['italica','y']],
    ['grand-budapest','The Grand Budapest Hotel',['l-air-de-panache']]
  ]
  const wishlist=[
    ['bleue','Guerlain','L’Heure Bleue','Eau de Parfum · 2026'],
    ['papier','Diptyque','L’Eau Papier','Eau de Toilette'],
    ['george','Penhaligon’s','The Tragedy of Lord George','Eau de Parfum'],
    ['terrible','Givenchy','L’Enfant Terrible','Eau de Parfum'],
    ['avenue','Givenchy','3 Avenue George V','Eau de Parfum'],
    ['gelsomino','Acqua di Parma','Gelsomino a Freddo','Eau de Parfum'],
    ['colonia','Acqua di Parma','Colonia','Eau de Cologne']
  ]
  const bySlug=new Map(bottles.map(bottle=>[bottle[0],bottle]))
  return `<section class="perfumes">
    <h2>Perfumes</h2>
    <p>Notes on my collection &nbsp;·&nbsp; 23 December 2026</p>
    <div class="family-links" role="navigation" aria-label="Perfume collections">
      ${collections.map(([id,title])=>`<a href="#${id}">${title}</a>`).join('')}
      <a href="#wishlist">Wishlist</a>
    </div>
    <div aria-live="polite" id="scent-count"></div>
    ${collections.map(([id,title,slugs],group)=>`<section class="scent-family" id="${id}">
    <h3>${title}</h3>
    <div class="bottle-gallery" data-size="${slugs.length}">
    ${slugs.map(key=>bySlug.get(key)).map(([slug,house,name,notes,review],i)=>`<article><img src="perfume-${slug}.webp" width="623" height="623" loading="${group===0&&i<2?"eager":"lazy"}" alt="Illustration of ${house} ${name}"><div><span>${house}</span><h4>${name}</h4><p class="scent-notes">${notes}</p></div><p>${review}</p></article>`).join('')}
    </div>
    </section>`).join('')}
    <section class="scent-family" id="wishlist">
      <h3>Wishlist</h3>
      <div class="wish-list">
        ${wishlist.map(([slug,house,name,edition])=>`<article class="wish-${slug}">
          <img loading="lazy" src="wish-${slug}.webp" width="${slug==='bleue'?1983:623}" height="${slug==='bleue'?793:623}" alt="Illustration of ${house} ${name}">
          <span>${house}</span><h4>${name}</h4><p class="scent-notes">${edition}</p>
        </article>`).join('')}
      </div>
      <div class="wish-list wish-houses" role="group" aria-label="Perfume houses">
        <article><img loading="lazy" src="wish-celine.webp" width="623" height="623" alt="Illustrated Celine boutique in sunlit limestone"><h4>Celine</h4></article>
        <article><img loading="lazy" src="wish-malle.webp" width="623" height="623" alt="Illustrated Frédéric Malle boutique at dusk"><h4>Frédéric Malle</h4></article>
      </div>
    </section>
  </section>`
}
