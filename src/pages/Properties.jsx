import { useEffect, useState } from 'react'
import { supabase } from '../supabase'
import { useSite } from '../useSite'
import PropertyCard from '../components/PropertyCard'
const plan=[['At booking','10% of BSP'],['Start of excavation','10%'],['Registry','40%'],['Raft + DPC','10%'],['Ground floor slab','10%'],['First floor slab','10%'],['Super structure','5%'],['Internal plaster','2.5%'],['Offer of possession','2.5% + other charges']]
export default function Properties(){
 const s=useSite(); const [ps,setPs]=useState([]); const [f,setF]=useState('all'); const [load,setLoad]=useState(true)
 useEffect(()=>{supabase.from('properties').select('*').order('sort').then(({data})=>{setPs(data||[]);setLoad(false)})},[])
 const list=ps.filter(p=>f==='all'||p.type===f)
 return <><section className="bg-gradient-to-br from-ink to-peacock py-16 text-center text-white"><h1 className="text-4xl font-bold md:text-5xl">Villas and plots</h1><p className="mt-2 text-white/80">Corner plots carry 7.5% PLC. Final terms as per builder buyer agreement.</p></section>
  <section className="mx-auto max-w-6xl px-4 py-10"><div className="mb-8 flex gap-2">{[['all','All'],['villa','Villas'],['plot','Plots']].map(([k,l])=><button key={k} onClick={()=>setF(k)} className={`rounded-full px-5 py-2 font-bold ${f===k?'bg-saffron text-white':'bg-white ring-1 ring-ink/20'}`}>{l}</button>)}</div>
   {load?<p>Loading properties...</p>:list.length?<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{list.map(p=><PropertyCard key={p.id} p={p} s={s}/>)}</div>:<p>No properties here yet. Check back soon.</p>}
   <div className="mt-12 overflow-x-auto rounded-2xl bg-white p-6 shadow"><h2 className="text-2xl font-bold">Payment plan (plot + construction)</h2>
    <table className="mt-4 w-full min-w-[420px] text-left text-sm"><tbody>{plan.map(([a,b])=><tr key={a} className="border-b border-ink/10"><td className="py-2">{a}</td><td className="py-2 font-bold">{b}</td></tr>)}</tbody></table>
    <p className="mt-3 text-xs text-ink/60">Extra: 5% GST, stamp duty, registry, EDC and IDC Rs 50/sq.ft each, submersible Rs 40,000, electric meter Rs 75,000 (3 KVA). Prices valid from 12-10-2026.</p></div></section></>}
