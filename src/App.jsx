import {Article,Posts} from './Blog'
import {articles} from './articles'
import {href,routes} from './routes'
import {useState,useEffect,useRef,Fragment} from 'react'
import {countries,ukGuide,universities,services,guide,tests} from './content'
import './App.css'
import './motion.css'
import './Header.css'
import {useReveals, useReducedMotion} from './motion'

const email=import.meta.env.VITE_COUNSELLING_EMAIL || 'info@globxplore.in'
const serviceIcons=['chat','plane','cap','bank','globe','home','mail','time','chat','keys','mail','cap','bank','work','people','globe','shield','compare']
const settlingIn=[5,4,13,14,15,16,17]
const links=[
 ['Home','home'],['About','home/about',['Student questions','home/faq']],
 ['Study in the UK','uk',['Interview practice','uk/interview'],['All destinations','home/cities'],...countries.slice(1).map((c,i)=>[c,i===0?'usa':'home/country'+(i+1)])],
 ['Courses','ielts',['IELTS exam format','ielts/format'],['Test preparation','home/prep']],
 ['Services','services',['Student life abroad','services/student-life'],...settlingIn.map(i=>[services[i][0],'services/service'+i])],['Contact','contact'],['Blog','blog']
]
const paths={
 work:'M3 7h18v14H3zM8 7V3h8v4M3 12q9 5 18 0M12 13v3',
 people:'M12 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM1 21v-2a7 6 0 0 1 14 0v2M16 4a4 4 0 0 1 0 8m1 2q6 1 6 7',
 shield:'M12 2 3 6v5q0 7 9 11 9-4 9-11V6zM8 12l3 3 5-6',
 compare:'M3 7h18l-4-4M21 17H3l4 4',

 chevron:'M6 9l6 6 6-6',
 menu:'M3 6h18M3 12h18M3 18h18',
 close:'M5 5l14 14M19 5 5 19',
 search:'M17 17l5 5M19 11a8 8 0 1 1-16 0 8 8 0 1 1 16 0',
 globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20',
 cap:'M1 9l11-5 11 5-11 5L1 9M6 12v5q6 5 12 0v-5M22 10v7',
 bank:'M2 9 12 3l10 6H2ZM5 12v7m5-7v7m4-7v7m5-7v7M2 22h20',
 time:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v7l4 2',
 mic:'M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0ZM5 10a7 7 0 0 0 14 0M12 17v5m-4 0h8',
 audio:'M3 16v-5a9 9 0 0 1 18 0v5M3 13h4v7H3ZM21 13h-4v7h4Z',
 laptop:'M4 4h16v13H4ZM4 17l-3 3h22l-3-3',
 keys:'M2 6h20v13H2ZM8 16h8M5 10h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M5 13h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M12 6V4q0-2 4-2',
 chat:'M4 17Q0 12 4 7T16 5Q25 10 19 16L21 21 15 19Q8 21 4 17ZM7 10h10M7 14h6',
 home:'M2 11 12 2l10 9M5 9v12h14V9M10 21v-7h4v7',
 mail:'M2 5h20v14H2ZM2 5l10 8 10-8',
 plane:'M2 10 22 2l-8 20-4-8-8-4ZM10 14 22 2'
}
function Icon({name}){return <svg viewBox="0 0 24 24" aria-hidden="true"><path d={paths[name]}/></svg>}
function Photo({n}){
 const count=n>=16?2:4
 return <div aria-hidden="true" className={n>=16?'extra':'photo'} style={{'--x':n%count*100/(count-1)+'%','--y':Math.floor(n%(count*count)/count)*100/(count-1)+'%'}}/>
}
function Header({page,hash}){
 const header=useRef(null)
 const active=links.find(([,url])=>hash==='#'+url)?.[1] || (page==='usa'?'uk':page)
 const [menu,setMenu]=useState(false)
 const [drop,setDrop]=useState('')
 const [query,setQuery]=useState('')
 const choices=[...links,...articles.map(a=>[a.title,a.slug]),...services.map(([s],i)=>[s,'services/service'+i]),...ukGuide.map(([s],i)=>[s,'uk/guide'+i]),...countries.map((c,i)=>[c,destination(i)]),...universities.map(([s,u],i)=>[s+' · '+u,'home/city'+i]),['IELTS Academic','ielts'],['Enquiry Form','home/enquiry']]
 const results=choices.filter(([s])=>s.toLowerCase().includes(query.trim().toLowerCase()))
 function close(){setMenu(false);setDrop('')}
 useEffect(()=>{
  if(!menu&&!drop)return
  function outside(e){
   if(!header.current?.contains(e.target))close()
  }
  document.addEventListener('pointerdown',outside)
  document.addEventListener('focusin',outside)
  return ()=>{
   document.removeEventListener('pointerdown',outside)
   document.removeEventListener('focusin',outside)
  }
 },[menu,drop])
 function escape(e){
  if(e.key!=='Escape')return
  if(drop){
   header.current.querySelector('nav button[aria-expanded="true"]')?.focus()
   setDrop('')
  }else{
   header.current.querySelector('.mobile')?.focus()
   close()
  }
 }
 return <header ref={header} onKeyDown={escape} onClick={e=>{if(e.target.closest('a'))close()}}>
   <a href={href('home')} className="brand"><img src="/favicon.jpg" alt="GlobXplore Overseas Education Consultancy"/></a>
   <div className="top"><a href={'mailto:'+email}><Icon name="mail"/>{email}</a><a href={href('home/enquiry')}><Icon name="chat"/>Enquiry Form</a></div>
   <button className="mobile" onClick={()=>{setDrop('');setMenu(!menu)}} aria-controls="primary" aria-expanded={menu}>
    Menu <Icon name={menu?'close':'menu'}/>
   </button>
   <nav id="primary" aria-label="Main navigation" className={menu?'visible':''}>
    {links.map(([label,url,...sub])=>{
     const open=drop===url
     const id='items-'+url.replace('/','-')
     return <div key={url} className="navItem">
      <a aria-current={url===active?'location':undefined} href={href(url)}>{label}</a>
      {!!sub.length&&<button className="chevron" aria-label={label+' options'} aria-expanded={open}
       aria-controls={open?id:undefined} onClick={()=>setDrop(open?'':url)}><Icon name="chevron"/></button>}
      {open&&<aside id={id}>{[[label,url],...sub].map(([title,to])=><a key={to} href={href(to)}>{title}</a>)}</aside>}
     </div>
    })}
    <button className="searchToggle" aria-label="Search" aria-expanded={drop==='search'} onClick={()=>setDrop(drop==='search'?'':'search')}><Icon name="search"/></button>
   {drop==='search'&&<aside className="search"><input autoFocus type="search" placeholder="Search courses, cities and services" aria-label="Search the site" value={query} onChange={e=>setQuery(e.target.value)}/>{results.map(([s,u])=><a key={s} href={href(u)}>{s}</a>)}{!results.length&&'No results found.'}</aside>}
   </nav>
 </header>
}
function destination(i){
 return i===0?'uk':i===1?'usa':'home/country'+i
}
function Footer(){
 return <footer><div className="wrap"><div className="cityLinks">{countries.map((c,i)=><a key={c} href={href(destination(i))}>{c}</a>)}</div>
 <div className="grid"><div><h3>GlobXplore</h3>Overseas Education Consultancy<p>UK admissions, scholarship guidance and visa preparation for students in India.</p><a href={href('contact')}>Contact our team →</a></div>
 <div><h3>Student Services</h3><a href={href('uk')}>Study in the UK</a><a href={href('usa')}>Study in the USA</a><a href={href('ielts')}>IELTS preparation</a><a href={href('services')}>Admission guidance</a><a href="/blog/">Blog</a></div>
 <div><h3>For Enquiries</h3><a href={'mailto:'+email}>{email}</a><a href={href('home/enquiry')}>Enquiry form</a><a href={href('home/faq')}>Student questions</a></div></div>
 <div className="copyright">© {new Date().getFullYear()} GlobXplore <a href="#" onClick={e=>{e.preventDefault();window.scrollTo(0,0)}}>Back to top ↑</a></div></div></footer>
}
function Form({contact=false}){
 const [draft,setDraft]=useState(false)
 const serviceField=useRef(null)
 useEffect(()=>{
  const selected=new URLSearchParams(window.location.search).get('service')
  if(contact&&services.some(([name])=>name===selected))serviceField.current.value=selected
 },[contact])
 const fields=contact?['Your name','Your email','Contact number','Subject']:['Your full name','Your email','Contact number','Course of interest']
 function submit(e){
  e.preventDefault()
  setDraft(true)
  const data=new FormData(e.currentTarget)
  window.location.href='mailto:'+email+'?subject='+encodeURIComponent(data.get('Subject')||'Study enquiry - '+data.get('Destination'))+'&body='+encodeURIComponent([...data].map(([k,v])=>k+': '+v).join('\n'))
 }
 return <form onSubmit={submit} onChange={()=>setDraft(false)}>
 {!contact&&<h2><Icon name="plane"/> Quick Enquiry</h2>}
 {fields.map(f=><label key={f}>{f}<input required={f!=='Contact number'} name={f} type={f.includes('email')?'email':f.includes('number')?'tel':'text'}/></label>)}
 <label>Preferred destination<select name="Destination">{countries.map(c=><option key={c}>{c}</option>)}</select></label>
 <label>Which service are you looking for?<select ref={serviceField} name="Service"><option>General consultation</option>{services.map(([s])=><option key={s}>{s}</option>)}</select></label>
 <label>Your question (optional)<textarea rows={contact?5:2} name="Message" placeholder="Tell us about your preferred intake and study plans"/></label>
 <small>Send the draft in your email app to complete your enquiry.</small><button className="btn">{draft?'Reopen email draft':'Open email draft'}</button>
 <div role="status">{draft&&<div className="draft"><Icon name="mail"/> Finish sending in your email app. If it didn’t open, email {email} directly.</div>}</div>
 </form>
}
function Hero(){
 const slides=[
 ['Personal counselling for students in India, from university selection to visa preparation','Study in the UK','Explore UK Courses','#uk'],
 ['Compare the UK with the USA, Canada, Australia, Ireland and France','Study Abroad','View Destinations','#home/cities'],
 ['Find scholarships and prepare your documents for an education loan','Fund Your Degree','Explore Funding','#uk/guide6'],
 ['Get ready for the English test your university accepts','IELTS | TOEFL | PTE','Explore IELTS','#ielts'],
 ['Review your statement of purpose, references and application before you submit','UK Admissions','Explore Services','#services']
 ]
 const count=slides.length
 const [index,setIndex]=useState(0)
 const [direction,setDirection]=useState(1)
 const [paused,setPaused]=useState(false)
 const [hover,setHover]=useState(false)
 const [visible,setVisible]=useState(false)
 const hero=useRef(null)
 const reduced=useReducedMotion()
 const playing=visible&&!paused&&!hover&&!reduced
 useEffect(()=>{
  const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting))
  observer.observe(hero.current)
  return ()=>observer.disconnect()
 },[])
 useEffect(()=>{
  if(!playing)return
  const timer=setInterval(()=>{
   if(document.hidden)return
   setDirection(1)
   setIndex(i=>(i+1)%count)
  },6500)
  return ()=>clearInterval(timer)
 },[playing,count])
 function show(next,dir){
  setPaused(true)
  setDirection(dir)
  setIndex((next+count)%count)
 }
 const [intro,title,label,link]=slides[index]
 return <div className="hero" ref={hero} role="region" aria-roledescription="carousel" aria-label="Study abroad highlights"
   onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)}
   onFocus={e=>{if(e.target.matches(':focus-visible'))setPaused(true)}}>
   <button className="arrow" aria-label="Previous slide" onClick={()=>show(index-1,-1)}>&lsaquo;</button>
   <div className="symbols" key={'icons'+index}>{['mic','keys','audio','laptop'].map(n=><i key={n}><Icon name={n}/></i>)}</div>
   <div className="caption" aria-live={playing?'off':'polite'} aria-atomic="true" style={{'--shift':direction*32+'px'}}>
    <div key={index} className="slideCopy"><div>{intro}</div><h1>{title}</h1><a className="btn" href={href(link)}>{label}</a></div>
   </div>
   <button className="arrow" aria-label="Next slide" onClick={()=>show(index+1,1)}>&rsaquo;</button>
   <div className="slideControls">
    {slides.map(([,name],i)=><button key={name} aria-label={'Show '+name} aria-current={index===i?'true':undefined} onClick={()=>show(i,i>index?1:-1)}/>)}
    {!reduced&&<button className="playback" aria-label={paused?'Play slideshow':'Pause slideshow'} onClick={()=>setPaused(!paused)}>{paused?'▶':'❚❚'}</button>}
   </div>
 </div>
}
function Schools({anchor=''}){
 const selected=anchor.startsWith('city')?universities[Number(anchor.slice(4))]?.[3]:countries[Number(anchor.replace('country',''))]
 const [country,setCountry]=useState(selected||countries[0])
 return <section className="wrap center" id="universities">
 <h2><Icon name="bank"/> Explore Universities</h2>
 <div className="filters">{countries.map((c,i)=><button id={'country'+i} key={c} aria-pressed={country===c} onClick={()=>setCountry(c)}>{c}</button>)}</div>
 <div className="grid">{universities.map(([city,school,url,c],i)=>country===c&&<a id={'city'+i} className="school" key={url} href={'https://www.'+url} target="_blank" rel="noreferrer">{school} &#8599;<small>{city}</small></a>)}</div>
 </section>
}
function Home({anchor}){

 return <><Hero/>
 <div className="pale"><div className="wrap stats">{[['globe','6','Study destinations','home/cities'],['cap','4','IELTS skills','ielts/format'],['bank',universities.length,'Featured universities','home/universities'],['time',services.length,'Student services','services']].map(([icon,value,title,url])=><a key={title} href={href(url)}><Icon name={icon}/><b>{value}</b>{title}</a>)}</div></div>
 <section className="wrap pair welcome" id="about"><Photo n={16}/><div><h2>Welcome to GlobXplore</h2><p>We help students in India plan undergraduate and postgraduate study in the UK. You can also compare options in the USA, Canada, Australia, Ireland and France. We start with your academic record, career plans and budget, then help you compare courses and build a university shortlist.</p><p>Bring us your questions about test scores, scholarships or education loans. We can also review your application, practise interview questions with you and help you plan your arrival.</p><a href={href('services')}>Explore all services →</a></div></section>
 <section className="pale" id="cities"><div className="wrap"><h2>Choose Your Study Destination</h2><div className="grid">{countries.map((country,i)=><a className="city" key={country} href={href(destination(i))}><Place index={i}/><b>{country}</b></a>)}</div></div></section>
 <section className="wrap center"><h2>Overseas Education Services</h2>
 <div className="grid">{[8,2,9,0,10,11,1,12,7].map(i=><a className="tile" key={i} href={href('services/service'+i)}>
   <Icon name={serviceIcons[i]}/><h3>{services[i][0]}</h3>{services[i][2]}
 </a>)}</div><a className="btn" href={href('services')}>View all services</a></section>
 <section className="pale studentLife"><div className="wrap">
  <h2>Student life abroad</h2>
  <p>From booking a flight to finding your first room, plan your move with a GlobXplore counsellor.</p>
  <div className="lifeLinks">{settlingIn.map(i=><a key={i} href={href('services/service'+i)}>
    <Icon name={serviceIcons[i]}/><span>{services[i][0]}</span><span aria-hidden="true">&rarr;</span>
  </a>)}</div>
 </div></section>
 <div id="prep" className="pair wrap center"><Photo n={17}/><div><b>PREPARE FOR UK ADMISSIONS</b><h2>IELTS | TOEFL | PTE</h2><p>English language tests</p><a className="btn" href={href('ielts')}>Explore IELTS</a> <a className="btn" href={href('home/enquiry')}>Enroll Now</a></div></div>
 <Posts featured/>
 <a className="promo" href={href('uk')}>Study in the UK →</a>
 <section className="pale" id="enquiry"><div className="wrap pair"><Photo n={18}/><Form/></div></section>
 <section className="wrap center" id="faq"><h2>Student Questions</h2><div className="grid">{[['When do I start?','Work backwards from the earliest application or scholarship deadline. Allow time for testing and recommendations.'],['What should I bring?','Bring your marksheets, scores, preferred subjects and an estimated annual budget.'],['Which UK intake should I choose?','Check the start dates for your chosen course and allow time for English tests, funding and visa preparation.']].map(([q,a],i)=><article className="tile" key={q}><Photo n={i+9}/><h3>{q}</h3>{a}</article>)}</div></section><Schools key={anchor} anchor={anchor}/></>
}
export default function App({page='home'}){
 const [anchor,setAnchor]=useState('')
 const pages={home:Home,services:Services,uk:UK,usa:USA,ielts:IELTS,contact:Contact,blog:Posts}
 const Page=pages[page]||Article
 useReveals(page)
 useEffect(()=>{
  document.title=routes[page][1]+' | GlobXplore'
  function change(){setAnchor(location.hash.slice(1))}
  change()
  window.addEventListener('hashchange',change)
  return ()=>window.removeEventListener('hashchange',change)
 },[page])
 useEffect(()=>{
  if(anchor)document.getElementById(anchor)?.scrollIntoView()
 },[anchor])
 return <div id="top"><Header page={Page===Article?'blog':page} hash={'#'+page+(anchor?'/'+anchor:'')}/><main><Page page={page} anchor={anchor}/></main><Footer/></div>
}
function Place({index}){
 return <div className="photo place" aria-hidden="true" style={{'--x':(index%2)*100+'%','--y':Math.floor(index/2)*50+'%'}}/>
}
function PageHero({type,title,children}){
 return <div className={'pageHero '+type}>{type==='uk'?<Place index={0}/>:<Photo n={type==='usa'?0:6}/>}<div>{type==='contact'&&<strong>Get In Touch</strong>}<h1>{title}</h1>{children}</div></div>
}
function Callout(){
 return <div className="callout"><div className="pair wrap"><div><h2>Dreaming of studying abroad but unsure where to start?</h2><p>Tell us your preferred course and intake. We’ll help you identify the next step.</p><a className="btn" href={href('contact')}>Contact Us</a></div><Photo n={19}/></div></div>
}
function Services(){
 return <><PageHero title="Our Services">Get help choosing a course, preparing your application and settling into your university city.<br/><a className="btn" href="#student-life">Explore student life abroad</a></PageHero>
 {services.map(([name,n,,copy],i)=>settlingIn.includes(i)?null:<Fragment key={name}>
  <section className={'row '+(i%2?'flip pale':'')} id={'service'+i}>
   <div className="wrap pair"><Photo n={n}/><div><h2><Icon name={serviceIcons[i]}/> {name}</h2><p>{copy}</p></div></div>
  </section>{i===2&&<Callout/>}
 </Fragment>)}
 <section id="student-life" className="studentLife pale"><div className="wrap">
  <h2>Student life abroad</h2>
  <p>Planning a move to the UK, USA, Canada, Australia, Ireland or France? Choose a service and tell us where you’re studying.</p>
  <div className="lifeCards">{settlingIn.map(i=>{
   const [name,,,copy]=services[i]
   return <article key={i} id={'service'+i}>
    <Icon name={serviceIcons[i]}/><h3>{name}</h3><p>{copy}</p>
    <a href={href('contact')+'?service='+encodeURIComponent(name)} aria-label={'Enquire about '+name}>Enquire now &rarr;</a>
   </article>
  })}</div>
 </div></section></>
}
function InterviewPractice({country='US'}){
 const prompts=[
  ['Why did you choose this university?', 'Name a specific course or research project and explain how it fits your goals.'],
  ['How does this degree build on your experience?', 'Describe a project you worked on and a skill you want to develop further.'],
  ['How will you cover tuition and living expenses?', 'Use your actual budget and distinguish confirmed funding from pending applications.']
 ]
 const [step,setStep]=useState(0)
 return <section className="wrap center" id="interview">
  <h2>{country} Student Interview Practice</h2>
  <p>Practise answering aloud in your own words, then check the prompt below.</p>
  <div className="tile" aria-live="polite">
   <small>Question {step+1} of {prompts.length}</small>
   <h3 key={step}>{prompts[step][0]}</h3>
   <details key={step}><summary>What to cover</summary><p>{prompts[step][1]}</p></details>
   <button className="btn" onClick={()=>setStep((step+1)%prompts.length)}>{step===prompts.length-1?'Start again':'Next question'}</button>
  </div>
 </section>
}
function UK(){
 return <><PageHero type="uk" title="Study in the UK">Find the right course, compare UK university offers and prepare for your first term. <br/><a className="btn" href={href('home/universities')}>Browse UK universities</a></PageHero>
 {ukGuide.map(([title,n,body,details],i)=><section className={'guide '+(i%2?'pale':'flip')} id={'guide'+i} key={title}>
  <div className="pair wrap"><div className="blob"><Photo n={n}/></div><div><h2>{title}</h2><p>{body}</p>
  {Array.isArray(details)?<ul>{details.map(d=><li key={d}>{d}</li>)}</ul>:<p>{details}</p>}
  {i===1&&<a href="https://www.ucas.com/">Explore UCAS &#8599;</a>}
  {i===4&&<a href={href('ielts')}>Explore IELTS &rarr;</a>}
  {i===5&&<a href="https://www.gov.uk/student-visa">Official UK Student visa guidance &#8599;</a>}
  </div></div></section>)}
 <InterviewPractice country="UK"/><Callout/></>
}
function USA(){
 return <><PageHero type="usa" title="Study in the USA">Compare campus life and research opportunities, plan your applications and explore scholarships and education loans.</PageHero>
 {guide.map(([title,n,body,details],i)=><section className={'guide '+(i%2?'pale':'flip')} id={'guide'+i} key={title}><div className="pair wrap"><div className="blob"><Photo n={n}/></div><div><h2>{title}</h2><p>{body}</p>{Array.isArray(details)?<ul>{details.map(d=><li key={d}>{d}</li>)}</ul>:<p>{details}</p>}{i===4&&<a href={href('ielts')}>Explore IELTS →</a>}{i===5&&<a href="https://travel.state.gov/content/travel/en/us-visas/study/student-visa.html">Official US student visa information ↗</a>}</div></div></section>)}<InterviewPractice/><Callout/></>
}
function IELTS(){
 const [tab,setTab]=useState(0)
 const [name,time,description,tip]=tests[tab]
 return <div className="ielts">
 <section className="pair wrap"><strong>IELTS</strong><div><h1>What is IELTS?</h1><p>The International English Language Testing System assesses how well you understand and use English. For students applying to universities in the UK and abroad, IELTS Academic can be one way to demonstrate English proficiency.</p><p>Check which test your department accepts and whether it asks for a particular overall band or minimum scores in individual skills.</p><p>Start with a timed practice test. A GlobXplore counsellor can help you compare IELTS, TOEFL and PTE requirements and plan your preparation around your course and scholarship deadlines.</p><a href={href('services/service9')}>Explore test preparation →</a></div></section>
 <section className="red"><div className="wrap grid center">{[['cap','Studies','Prepare for academic discussions, lectures and writing at an English-speaking university.'],['globe','Migration','Check the destination authority’s accepted test and version before registering.'],['bank','Work','Ask your employer or professional body what evidence of English proficiency it accepts.']].map(([icon,t,d])=><div key={t}><Icon name={icon}/><h3>IELTS for {t}</h3>{d}</div>)}</div></section>
 <section className="wrap center"><h2>IELTS test types</h2><div className="pair"><div><Photo n={11}/><h3>IELTS Academic</h3>For students planning undergraduate or postgraduate study in English. Practise analysing information, explaining ideas and responding to academic texts.</div><div><Photo n={6}/><h3>IELTS General Training</h3>Focuses on everyday, workplace and social English. Confirm which version is appropriate for your purpose before booking.</div></div></section>
 <section className="wrap"><h2>IELTS characteristics</h2><p>Both tests cover listening, reading, writing and speaking. Listening and Speaking are shared across both versions. The Reading and Writing tasks differ to reflect academic or everyday situations.</p><p>Your results include a band for each skill and an overall band. Compare each of these with your university’s requirements before deciding whether to retake the test.</p></section>
 <section className="wrap" id="format"><h2>IELTS Exam Format</h2><div className="tabs">{tests.map(([s],i)=><button key={s} aria-pressed={tab===i} onClick={()=>setTab(i)}><Icon name={['audio','cap','keys','mic'][i]}/>{s}</button>)}</div><div key={tab} className="panel" aria-live="polite"><b>{name} · {time}</b><p>{description}</p><b>Practice exercise</b><p>{tip}</p><a href={href('home/enquiry')}>Enquire about preparation →</a></div></section>
 <section className="wrap"><h3>Disclaimer</h3>GlobXplore provides independent preparation guidance. For registration, sample questions and current test details, visit <a href="https://ielts.org/">IELTS.org ↗</a>.</section></div>
}
function Contact(){
 return <><PageHero type="contact" title="Contact Us"/><section className="contactBox wrap"><div><Icon name="plane"/><h2>Send Us an Email</h2><a href={'mailto:'+email}>{email}</a></div><Form contact/></section><section className="center pale"><h2>Plan Your UK or Overseas Studies</h2><p>Share your preferred intake, subject and study budget so we can discuss suitable programs, scholarships and next steps.</p><a href={href('home/enquiry')} className="btn">Request an appointment</a></section></>
}


