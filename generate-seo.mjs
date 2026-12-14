import {readFile,writeFile} from 'node:fs/promises'
import process from 'node:process'
import {loadEnv} from 'vite'
import {pageHead,siteOrigin} from './seo.mjs'
import {routes} from './src/routes.js'

const mode=process.argv[2] || 'production'
const origin=siteOrigin(loadEnv(mode,process.cwd()).VITE_SITE_URL)
const pages=Object.values(routes)
const xml=pages.map(([path])=>'  <url><loc>'+origin+path+'</loc></url>').join('\n')
const sitemap='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+xml+'\n</urlset>\n'
const robots='User-agent: *\nAllow: /\n\nSitemap: '+origin+'/sitemap.xml\n'
const links=items=>items.map(([path,title,description])=>'- ['+title+']('+origin+path+'): '+description).join('\n')
const guides=pages.filter(([path])=>path.startsWith('/blog/') && path!=='/blog/')
const llms=[
 '# GlobXplore',
 '> GlobXplore is an overseas education consultancy for students in India, with a focus on UK admissions. Other destinations include the United States, Canada, Australia, Ireland and France.',
 '## Study destinations and services',
 links(pages.filter(p=>!guides.includes(p))),
 '## Student guides',
 links(guides),
 '## Optional',
 '- [XML sitemap]('+origin+'/sitemap.xml)'
].join('\n\n')+'\n'
const source=await readFile('index.html','utf8')
const updated=source.replace(/<!-- SEO:start -->[\s\S]*?<!-- SEO:end -->/,()=>'<!-- SEO:start -->\n'+pageHead('home',origin)+'\n<!-- SEO:end -->')
if(updated!==source)await writeFile('index.html',updated)
for(const [name,content] of Object.entries({'sitemap.xml':sitemap,'robots.txt':robots,'llms.txt':llms})){
 await writeFile('public/'+name,content)
}
console.log('SEO files generated for '+pages.length+' URLs')
