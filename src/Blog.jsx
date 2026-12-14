import {articles} from './articles'
import {href} from './routes'
import './Blog.css'

export function Posts({featured=false}){
 const Heading=featured?'h2':'h1'
 return <section id="news" className="wrap center">
  <Heading>{featured?'Latest study guides':'UK study guides for Indian students'}</Heading>
  <div className="grid">{articles.slice(0,featured?3:articles.length).map(a=>
   <a className="post pale" key={a.slug} href={href(a.slug)}>
    <div className="photo" style={{'--x':a.image%4*100/3+'%','--y':Math.floor(a.image/4)*100/3+'%'}}/>
    <small>{a.category}</small><h3>{a.title}</h3><p>{a.description}</p>
   </a>)}</div>
  {featured&&<a className="btn" href="/blog/">Read all guides →</a>}
 </section>
}
export function Article({page}){
 const a=articles.find(item=>item.slug===page)
 const next=articles[(articles.indexOf(a)+1)%articles.length]
 return <article className="reading">
  <div className="pale"><div className="column">
   <div className="crumbs"><a href="/">Home</a> / <a href="/blog/">Blog</a> / {a.category}</div>
   <h1>{a.title}</h1>
   <small>By GlobXplore · <time dateTime="2026-12-14">14 December 2026</time></small>
   <p>{a.intro}</p>
  </div></div>
  <div className="column">
   <aside><b>In this guide</b>{a.sections.map(([heading],i)=><a key={heading} href={'#part-'+i}>{heading}</a>)}</aside>
   {a.sections.map(([heading,...paragraphs],i)=><section key={heading} id={'part-'+i}><h2>{heading}</h2>{paragraphs.map(p=><p key={p}>{p}</p>)}</section>)}
   <h2>Official sources</h2>
   {a.sources.map(([name,url])=><p key={url}><a href={url}>{name} ↗</a></p>)}
   <p><a href={href(a.next)}>Explore related guidance →</a></p>
   <a className="btn" href="/contact/">Ask a counsellor</a>
   <p className="next">Read next · <a href={href(next.slug)}>{next.title}</a></p>
  </div>
 </article>
}
