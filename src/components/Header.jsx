import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { useSite } from '../useSite'
const links=[['/','Home'],['/properties','Villas & plots'],['/about','About'],['/brochures','Brochures'],['/contact','Contact']]
export default function Header(){
 const [o,setO]=useState(false); const s=useSite()
 const cls=({isActive})=>'px-3 py-2 font-medium '+(isActive?'text-saffron':'text-ink hover:text-saffron')
 return <header className="sticky top-0 z-40 border-b border-gold/30 bg-ivory/95 backdrop-blur">
  <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
   <Link to="/" className="flex items-center gap-3 text-ink"><img src="/narayan-dham-mark.svg" alt="" className="h-12 w-12"/><span className="font-display text-xl font-bold leading-tight md:text-2xl">{s.site_name}<span className="block font-sans text-[10px] font-semibold tracking-[.12em] text-gold">{s.tagline}</span></span></Link>
   <nav className="hidden items-center gap-1 md:flex">{links.map(([t,l])=><NavLink key={t} to={t} className={cls} end>{l}</NavLink>)}
    <a href={`tel:${s.phone}`} className="btn ml-3 !py-2">Call {s.phone}</a></nav>
   <button aria-label="Menu" className="md:hidden text-3xl" onClick={()=>setO(!o)}>{o?'×':'☰'}</button></div>
  {o&&<nav className="flex flex-col border-t border-gold/30 px-4 pb-3 md:hidden">{links.map(([t,l])=><NavLink key={t} to={t} className={cls} end onClick={()=>setO(false)}>{l}</NavLink>)}</nav>}
 </header>}
