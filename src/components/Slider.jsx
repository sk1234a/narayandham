import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../supabase'

const fallbackSlides=[
 {id:'1',title:'Your 3 BHK villa in Greater Noida West',subtitle:'Sector 12, Sunpura. Gated society, wide roads and 24x7 security.',image_url:'',sort:1},
 {id:'2',title:'Premium independent villas',subtitle:'Modern 3 BHK homes planned for natural light, privacy and comfortable family living.',image_url:'',sort:2},
 {id:'3',title:'Residential plots from 60 sq.yd.',subtitle:'Choose a well-connected plot in a secure, thoughtfully planned community.',image_url:'',sort:3},
 {id:'4',title:'A brighter life for every family',subtitle:'Wide roads, temple, CCTV cameras and everyday amenities close to home.',image_url:'',sort:4},
 {id:'5',title:'Book your site visit today',subtitle:'Explore villas and plots, compare plans and find the right home for your family.',image_url:'',sort:5}
]

export default function Slider({s}){
 const [slides,setSlides]=useState(fallbackSlides); const [i,setI]=useState(0)
 useEffect(()=>{supabase.from('slides').select('*').eq('active',true).order('sort').then(({data})=>{if(data?.length){const managed=data.map((sl,k)=>({...sl,id:sl.id||`slide-${k}`})); setSlides(managed.length<5?[...managed,...fallbackSlides.filter(f=>!managed.some(m=>m.title===f.title))].slice(0,5):managed)}})},[])
 useEffect(()=>{if(slides.length<2)return; const t=setInterval(()=>setI(x=>(x+1)%slides.length),5000); return()=>clearInterval(t)},[slides])
 const cur=slides[i]
 const isVideo = url => /\.(mp4|webm|mov)(\?|$)/i.test(url||'')
 return <section className="relative flex min-h-[78vh] items-center overflow-hidden bg-gradient-to-br from-ink via-[#2b2660] to-peacock">
  <img src="/villa-hero.svg" alt="Narayan Dham villa community" className="absolute inset-0 h-full w-full object-cover"/>
  {slides.map((sl,k)=>sl.image_url&&!isVideo(sl.image_url)&&<img key={sl.id} src={sl.image_url} alt={sl.title||''} className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${k===i?'opacity-100':'opacity-0'}`}/>)}
  {cur?.image_url&&isVideo(cur.image_url)&&<video key={cur.id} className="absolute inset-0 h-full w-full object-cover" src={cur.image_url} autoPlay muted loop playsInline/>}
  <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/60 to-transparent"/>
  <div className="relative mx-auto w-full max-w-6xl px-4 py-16 text-white">
   <img src="/narayan-dham-logo.svg" alt="Narayan Dham — A Home for a Brighter Tomorrow" className="mb-6 h-16 max-w-[19rem] md:h-24"/>
   <p className="mb-3 inline-block rounded-full border border-gold/50 bg-ink/50 px-4 py-1 text-sm font-bold text-gold">Sector 12 · Greater Noida West</p>
   <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">{cur?.title||s.hero_title}</h1>
   <p className="mt-4 max-w-xl text-lg text-white/85">{cur?.subtitle||s.hero_sub}</p>
   <div className="mt-8 flex flex-wrap gap-3"><Link to="/properties" className="btn">Explore the community <span aria-hidden="true" className="ml-2">→</span></Link><Link to="/contact" className="btn-o">Book a site visit</Link></div>
   {slides.length>1&&<div className="mt-10 flex gap-2">{slides.map((_,k)=><button key={k} aria-label={`Slide ${k+1}`} onClick={()=>setI(k)} className={`h-2 rounded-full transition-all ${k===i?'w-10 bg-saffron':'w-2 bg-white/50'}`}/>)}</div>}
  </div></section>
}
