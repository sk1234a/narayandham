import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../../supabase'
export default function Login(){
 const nav=useNavigate(); const [e,setE]=useState(''); const [p,setP]=useState(''); const [err,setErr]=useState(''); const [show,setShow]=useState(false)
 const go=async ev=>{ev.preventDefault();const {error}=await supabase.auth.signInWithPassword({email:e,password:p});error?setErr(error.message):nav('/admin')}
 return <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_top_right,_#397d76,_#211e45_55%,_#111025)] p-4">
  <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full border border-gold/30"/><div className="pointer-events-none absolute -bottom-32 -right-12 h-[30rem] w-[30rem] rounded-full border border-white/10"/>
  <form onSubmit={go} className="relative w-full max-w-md space-y-5 rounded-3xl border border-white/60 bg-white p-8 shadow-2xl md:p-10"><Link to="/" className="flex items-center gap-3"><img src="/narayan-dham-mark.svg" alt="" className="h-14 w-14"/><span className="font-display text-xl font-bold text-ink">Narayan Dham<span className="block font-sans text-xs font-medium text-gold">A Home for a Brighter Tomorrow</span></span></Link><div className="border-t border-ink/10 pt-4"><p className="text-xs font-bold uppercase tracking-[.2em] text-peacock">Jewar Lands Infracon</p><h1 className="mt-1 text-3xl font-bold">Welcome back</h1><p className="mt-1 text-sm text-ink/60">Sign in to manage your website.</p></div>
   <label className="block text-sm font-semibold">Email<input className="inp mt-1" type="email" placeholder="name@company.com" value={e} onChange={x=>setE(x.target.value)} required/></label>
   <label className="block text-sm font-semibold">Password<div className="relative mt-1"><input className="inp pr-12" type={show?'text':'password'} placeholder="Enter your password" value={p} onChange={x=>setP(x.target.value)} required/><button type="button" onClick={()=>setShow(!show)} aria-label={show?'Hide password':'Show password'} className="absolute inset-y-0 right-3 text-xs font-bold text-peacock">{show?'HIDE':'SHOW'}</button></div></label>
   {err&&<p className="text-sm text-red-600">{err}</p>}<button className="btn w-full">Log in</button></form></div>}
