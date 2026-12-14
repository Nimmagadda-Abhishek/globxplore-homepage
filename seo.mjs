import {routes} from './src/routes.js'
import {articles} from './src/articles.js'

export function siteOrigin(value){
 const domain=new URL(value || 'https://globxplore.in')
 if(domain.protocol!=='https:')throw Error('Set VITE_SITE_URL to the public HTTPS origin')
 return domain.origin
}

export function pageHead(page,origin){
 const [path,name,description]=routes[page]
const escape=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
const org={'@type':'Organization','@id':origin+'/#organization',name:'GlobXplore',url:origin+'/',logo:origin+'/favicon.jpg'}
const site={'@type':'WebSite','@id':origin+'/#website',name:'GlobXplore',url:origin+'/',publisher:{'@id':org['@id']}}
  const article=articles.find(a=>a.slug===page)
  const url=origin+path
  const title=name+' | GlobXplore'
  const image=origin+'/banner.webp'
  const info={'@type':page==='contact'?'ContactPage':page==='blog'?'CollectionPage':'WebPage','@id':url+'#webpage',url,name,description,inLanguage:'en-IN',isPartOf:{'@id':site['@id']}}
  const graph=[org,site,info]
  if(page!=='home'){
   const crumbs=[['Home',origin+'/']]
   if(article)crumbs.push(['Blog',origin+'/blog/'])
   crumbs.push([name,url])
   graph.push({'@type':'BreadcrumbList',itemListElement:crumbs.map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item}))})
  }
  if(article)graph.push({'@type':'BlogPosting',headline:name,description,url,articleSection:article.category,author:{'@id':org['@id']},publisher:{'@id':org['@id']},datePublished:'2026-12-14',mainEntityOfPage:{'@id':info['@id']},citation:article.sources.map(([,link])=>link)})
  const meta=[
   '<title>'+escape(title)+'</title>',
   '<meta name="description" content="'+escape(description)+'">',
   '<meta name="author" content="GlobXplore">',
   '<link rel="sitemap" type="application/xml" href="/sitemap.xml">',
   '<link rel="canonical" href="'+url+'">',
   '<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">',
   ...Object.entries({title,description,url,type:article?'article':'website',image,site_name:'GlobXplore',locale:'en_IN'}).map(([k,v])=>'<meta property="og:'+k+'" content="'+escape(v)+'">'),
   '<meta name="twitter:card" content="summary_large_image">',
   ...Object.entries({title,description,image}).map(([k,v])=>'<meta name="twitter:'+k+'" content="'+escape(v)+'">'),
   '<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@graph':graph},null,2).replaceAll('<','\\u003c')+'</script>'
  ].join('\n')
 return meta
}

export function replaceHead(html,page,origin){
 const block=/<!-- SEO:start -->[\s\S]*?<!-- SEO:end -->/
 if(!block.test(html))throw Error('Missing SEO markers in index.html')
 return html.replace(block,()=>pageHead(page,origin))
}
