import {mkdir,readFile,writeFile} from 'node:fs/promises'
import {createServer,loadEnv} from 'vite'
import {createElement} from 'react'
import {renderToString} from 'react-dom/server'
import {routes} from './src/routes.js'
import {siteOrigin,replaceHead} from './seo.mjs'
import process from 'node:process'

const env=loadEnv('production',process.cwd())
const origin=siteOrigin(env.VITE_SITE_URL)
const template=await readFile('dist/index.html','utf8')
const server=await createServer({configFile:false,mode:'production',cacheDir:'node_modules/.gx-static',server:{middlewareMode:true,hmr:false,watch:null},optimizeDeps:{noDiscovery:true},oxc:{jsx:{runtime:'automatic'}}})
const pages=new Map()
try{
 const App=(await server.ssrLoadModule('/src/App.jsx')).default
 for(const [page,[path]] of Object.entries(routes)){
  const body=renderToString(createElement(App,{page}))
  const html=replaceHead(template,page,origin).replace(/<noscript>[\s\S]*?<\/noscript>/,'').replace('<div id="root"></div>',()=>'<div id="root">'+body+'</div>')
  if((html.match(/<h1[ >]/g)||[]).length!==1||!html.includes('rel="canonical"'))throw Error('Invalid SEO markup '+path)
  pages.set(path,html)
  await mkdir('dist'+path,{recursive:true})
  await writeFile('dist'+path+'index.html',html)
 }
}finally{await server.close()}
for(const [path,html] of pages){
 for(const [,link] of html.matchAll(/<a [^>]*href="(\/[^"]*)"/g)){
  const target=new URL(link,origin)
  const to=target.pathname, id=target.hash.slice(1)
  if(!pages.has(to)||id&&!pages.get(to).includes('id="'+id+'"'))throw Error(path+' links to missing '+link)
 }
}
console.log('Generated and checked '+pages.size+' pages for '+origin)
