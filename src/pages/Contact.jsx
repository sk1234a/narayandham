import { useState } from 'react'
import { supabase } from '../supabase'
import { useSite } from '../useSite'
export default function Contact(){
 const s=useSite(); const [f,setF]=useState({name:'',phone:'',email:'',message:''}); const [st,setSt]=useState('')
 const ch=e=>setF({...f,[e.target.name]:e.target.value})
 const send=async e=>{e.preventDefault();setSt('Sending...');const {error}=await supabase.from('leads').insert(f)
  if(error)setSt('Could not send. Please call or WhatsApp us.');else{setSt('Thanks. We will call you shortly.');setF({name:'',phone:'',email:'',message:''})}}
 return <><section className="bg-gradient-to-br from-ink to-peacock py-16 text-center text-white"><h1 className="text-4xl font-bold md:text-5xl">Contact us</h1></section>
  <section className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-2">
   <form onSubmit={send} className="space-y-4 rounded-2xl bg-white p-6 shadow">
    <input className="inp" name="name" placeholder="Your name" value={f.name} onChange={ch} required/>
    <input className="inp" name="phone" placeholder="Phone number" value={f.phone} onChange={ch} required/>
    <input className="inp" type="email" name="email" placeholder="Email (optional)" value={f.email} onChange={ch}/>
    <textarea className="inp" rows="4" name="message" placeholder="Which villa or plot are you looking for?" value={f.message} onChange={ch}/>
    <button className="btn w-full">Request a call back</button>{st&&<p role="status" className="text-sm font-bold text-peacock">{st}</p>}</form>
   <div className="space-y-4"><div className="rounded-2xl bg-white p-6 shadow"><h3 className="text-xl font-bold">Site</h3><p>{s.site_address}</p><h3 className="mt-4 text-xl font-bold">Office</h3><p>{s.address}</p>
    <p className="mt-4"><a className="font-bold text-saffron" href={`tel:${s.phone}`}>{s.phone}</a><br/><a href={`mailto:${s.email}`}>{s.email}</a></p>
    <a className="btn mt-4 !bg-[#25D366]" href={`https://wa.me/${s.whatsapp}`} target="_blank" rel="noreferrer">Chat on WhatsApp</a></div>
    {s.map_url&&<iframe title="Map" src={s.map_url} className="h-64 w-full rounded-2xl border-0" loading="lazy"/>}</div></section></>}
