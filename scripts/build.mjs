import {readFileSync,writeFileSync,mkdirSync,copyFileSync,readdirSync,rmSync} from 'node:fs'
const read=file=>readFileSync('src/'+file,'utf8')
const templates=Object.fromEntries(['page','reader','catalogue','approval','favourite'].map(id=>[id,read(id+'.html')]))
templates.page=templates.page.replace('/*base*/',()=>read('css/base.css'))
const sources=[...JSON.parse(read('sources.json')),'routes.js'].map(read).join('\n;\n')
rmSync('dist',{recursive:true,force:true})
for(const dir of ['client','server','.openai'])mkdirSync('dist/'+dir,{recursive:true})
copyFileSync('.openai/hosting.json','dist/.openai/hosting.json')
for(const file of readdirSync('src').filter(f=>f.endsWith('.webp')||f.endsWith('.woff2')||f==='cooking.js'))copyFileSync('src/'+file,'dist/client/'+file)
writeFileSync('dist/client/book.css',['reader','catalogue','editorial'].map(f=>read('css/'+f+'.css')).join('\n'))
const worker=`const templates=${JSON.stringify(templates)}
export function cookbook(location){
${sources}
return {render,searchIndex,normal}
}
export default {
  fetch(request,env){
    const url=new URL(request.url)
    if(url.pathname==='/'||url.pathname==='/index.html')return cookbook(url).render()
    if(env?.ASSETS)return env.ASSETS.fetch(request)
    return new Response('Not found',{status:404})
  }
}`
writeFileSync('dist/server/index.js',worker)
const {cookbook}=await import('../dist/server/index.js')
const {normal,searchIndex}=cookbook(new URL('https://localhost/'))
writeFileSync('dist/client/search.js','const normal='+normal.toString()+'\nconst entries='+JSON.stringify(searchIndex())+'\n'+read('search.js'))
