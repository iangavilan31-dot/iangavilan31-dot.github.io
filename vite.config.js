import {defineConfig} from 'vite'
import {readFileSync} from 'node:fs'
import {feature,player,track,row} from './src/render.js'
import {gardenerArt} from './src/notebook-art.js'
export default defineConfig({
  base:'./',
  plugins:[{
    name:'portfolio',
    resolveId(id){if(id==='virtual:catalog')return '\0catalog'},
    load(id){if(id==='\0catalog')return 'export default '+JSON.stringify(readFileSync('public/data/projects.json','utf8'))},
    configureServer(server){
      server.middlewares.use((req,res,next)=>{
        if (/^\/(making|projects)\/[a-z0-9-]+\/(?:\?.*)?$/.test(req.url||'')) req.url=req.url.replace(/\/(?=\?|$)/,'/index.html')
        next()
      })
    },
    transformIndexHtml:{order:'pre',handler(html){
      const all=JSON.parse(readFileSync('public/data/projects.json','utf8'))
      const games=all.filter(p=>p.video)
      const render={garden:gardenerArt,projects:all.filter(p=>p.featured).map(feature).join('\n'),'first-game':player(games[0]),playlist:games.map(track).join('\n'),rows:all.map(row).join('\n'),total:all.length+' projects'}
      return html.replace(/<!-- ([a-z-]+) -->/g,(_,key)=>render[key]??'')
    }}
  }]
})
