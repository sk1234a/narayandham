import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { supabase } from '../../supabase'
import Crud from './Crud'
import Settings from './Settings'
const T={
 slides:{label:'Hero slider',table:'slides',order:'sort',asc:true,fields:[{k:'title',l:'Title'},{k:'subtitle',l:'Subtitle'},{k:'image_url',l:'Background image or MP4 video',t:'file',accept:'image/*,video/mp4,video/webm'},{k:'sort',l:'Order',t:'number'},{k:'active',l:'Show on site',t:'check'}]},
 videos:{label:'Home video',table:'videos',fields:[{k:'title',l:'Title'},{k:'url',l:'Video (upload mp4 or YouTube link)',t:'file',accept:'video/*'},{k:'is_active',l:'Show on Home (newest active one plays)',t:'check'}]},
 properties:{label:'Properties',table:'properties',order:'sort',asc:true,fields:[{k:'title',l:'Title'},{k:'type',l:'Type',t:'select',o:['villa','plot']},{k:'plot_no',l:'Plot no.'},{k:'size_sq_yd',l:'Size (sq.yd)',t:'number'},{k:'area_sqft',l:'Area (sq.ft)',t:'number'},{k:'bedrooms',l:'BHK',t:'number'},{k:'price',l:'Price (Rs)',t:'number'},{k:'status',l:'Status',t:'select',o:['available','booked','sold']},{k:'description',l:'Description',t:'textarea'},{k:'image_url',l:'Image',t:'file',accept:'image/*'},{k:'featured',l:'Show on Home',t:'check'},{k:'sort',l:'Order',t:'number'}]},
 leads:{label:'Enquiries',table:'leads',readOnly:true,fields:[{k:'name',l:'Name'},{k:'phone',l:'Phone'},{k:'email',l:'Email'},{k:'message',l:'Message'},{k:'created_at',l:'Date'}]}}
export default function Dashboard(){
 const nav=useNavigate(); const [ok,setOk]=useState(false); const [tab,setTab]=useState('settings')
 useEffect(()=>{supabase.auth.getSession().then(({data})=>data.session?setOk(true):nav('/admin/login'))},[])
 if(!ok)return null
 const out=async()=>{await supabase.auth.signOut();nav('/admin/login')}
 return <div className="min-h-screen bg-[#f5f3ed]"><header className="flex flex-wrap items-center justify-between gap-3 bg-gradient-to-r from-ink to-[#34305f] px-5 py-4 text-white shadow-lg"><h1 className="flex items-center gap-3 text-xl font-bold"><img src="/narayan-dham-mark.svg" alt="" className="h-10 w-10 rounded-full bg-white p-1"/>Narayan Dham <span className="hidden text-sm font-medium text-gold sm:inline">· Website studio</span></h1>
  <div className="flex gap-4 text-sm"><Link to="/" target="_blank">View site</Link><button onClick={out}>Log out</button></div></header>
  <nav className="flex flex-wrap gap-2 p-4">{[['settings','Site settings'],...Object.entries(T).map(([k,t])=>[k,t.label])].map(([k,l])=><button key={k} onClick={()=>setTab(k)} className={`rounded-full px-4 py-2 text-sm font-bold ${tab===k?'bg-saffron text-white':'bg-white ring-1 ring-ink/20'}`}>{l}</button>)}</nav>
  <div className="p-4">{tab==='settings'?<Settings/>:<Crud key={tab} {...T[tab]}/>}</div></div>}
