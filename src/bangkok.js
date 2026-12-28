const bangkok = (() => {
  const dishes = {
    'gaeng-jued':gaengJued,
    'guay-tiew-nam-sai':guayTiew,
    'khao-tom':khaoTom,
    jok
  }
  for(const [key,dish] of Object.entries(dishes)){
    dish.yieldLabel='Serves 2'
    dish.controls=(dish.controls||'')+'<div class="blends"><h3>Choose your soup</h3>'+Object.entries(dishes).map(([id,d])=>
      `<a href="?recipe=${id}#ingredients" ${key===id?'aria-current="true"':''}><b>${d.title}</b><span>${d.texture}</span></a>`
    ).join('')+'</div>'
  }
  return dishes
})()
