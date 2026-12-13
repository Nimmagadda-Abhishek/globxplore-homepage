import {useEffect,useState} from 'react'

const preference='(prefers-reduced-motion: reduce)'

export function useReducedMotion(){
  const [reduced,setReduced]=useState(false)
  useEffect(()=>{
    const query=window.matchMedia(preference)
    const update=()=>setReduced(query.matches)
    update()
    query.addEventListener('change',update)
    return ()=>query.removeEventListener('change',update)
  },[])
  return reduced
}

export function useReveals(page){
  const reduced=useReducedMotion()
  useEffect(()=>{
    if(reduced || window.matchMedia(preference).matches || !window.IntersectionObserver)return
    const animations=new Set()
    const observer=new IntersectionObserver(entries=>{
      let delay=0
      for(const entry of entries){
        if(!entry.isIntersecting)continue
        const el=entry.target
        observer.unobserve(el)
        if(entry.boundingClientRect.bottom<60 || el.matches(':focus-within'))continue
        const animation=el.animate([
          {opacity:0,transform:'translateY(22px)'},
          {opacity:1,transform:'translateY(0)'}
        ],{duration:520,delay:Math.min(delay,180),fill:'backwards',easing:'cubic-bezier(.2,.7,.2,1)'})
        delay+=60
        animations.add(animation)
        animation.onfinish=()=>animations.delete(animation)
      }
    },{rootMargin:'0px 0px -4% 0px'})
    document.querySelectorAll('main section h2, main .grid > :not(.school), main .pair > .photo, main .blob, main .extra, main form, main .stats a, main .promo, footer .grid > div').forEach(el=>observer.observe(el))
    return ()=>{
      observer.disconnect()
      animations.forEach(animation=>animation.cancel())
    }
  },[page,reduced])
}
