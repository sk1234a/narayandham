import { useEffect, useState } from 'react'
import { supabase, DEFAULTS } from '../../supabase'
const L={site_name:'Site name',tagline:'Tagline',hero_title:'Hero title (when slide has none)',hero_sub:'Hero subtitle',phone:'Phone',whatsapp:'WhatsApp number (country code, no +)',email:'Email',address:'Office address',site_address:'Site address',about:'About text',video_title:'Video section title',live_on:'Live ON? (true / false)',live_url:'Live stream URL (YouTube live link or embed URL)',map_url:'Google Maps embed URL'}
export default function Settings(){
 const [v,setV]=useState(DEFAULTS); const [m,setM]=useState('')
 useEffect(()=>{supabase.from('site_settings').select('*').then(({data})=>data&&setV(o=>({...o,...Object.fromEntries(data.map(r=>[r.key,r.value]))})))},[])
 const save=async e=>{e.preventDefault();const {error}=await supabase.from('site_settings').upsert(Object.keys(L).map(key=>({key,value:v[key]??''})));setM(error?error.message:'Saved')}
 return <form onSubmit={save} className="grid max-w-3xl gap-3 rounded-xl bg-white p-5 shadow">{Object.keys(L).map(k=><label key={k} className="text-sm font-medium">{L[k]}
  {k==='about'||k==='hero_sub'?<textarea className="inp mt-1" rows="3" value={v[k]||''} onChange={e=>setV({...v,[k]:e.target.value})}/>:<input className="inp mt-1" value={v[k]||''} onChange={e=>setV({...v,[k]:e.target.value})}/>}</label>)}
  <button className="btn !py-2">Save settings</button>{m&&<p className="text-sm font-bold text-peacock">{m}</p>}</form>}
