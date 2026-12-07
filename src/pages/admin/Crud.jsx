import { useEffect, useState } from 'react'
import { supabase } from '../../supabase'
async function upload(file){const path=`${Date.now()}-${file.name.replace(/\s+/g,'_')}`
 const {error}=await supabase.storage.from('media').upload(path,file); if(error){alert(error.message);return null}
 return supabase.storage.from('media').getPublicUrl(path).data.publicUrl}
export default function Crud({table,fields,order='created_at',readOnly,asc=false}){
 const [rows,setRows]=useState([]); const [f,setF]=useState({}); const [busy,setBusy]=useState(false)
 const load=async()=>{const {data}=await supabase.from(table).select('*').order(order,{ascending:asc});setRows(data||[])}
 useEffect(()=>{load();setF({})},[table])
 const save=async e=>{e.preventDefault();const body={};fields.forEach(x=>{let v=f[x.k];if(x.t==='number')v=v===''||v==null?null:Number(v);if(x.t==='check')v=!!v;if(x.t==='select'&&!v)v=x.o[0];if(v!==undefined)body[x.k]=v})
  const {error}=f.id?await supabase.from(table).update(body).eq('id',f.id):await supabase.from(table).insert(body)
  if(error)alert(error.message);else{setF({});load()}}
 const del=async id=>{if(confirm('Delete this item?')){await supabase.from(table).delete().eq('id',id);load()}}
 const pick=async(k,file)=>{if(!file)return;setBusy(true);const u=await upload(file);setBusy(false);if(u)setF(o=>({...o,[k]:u}))}
 return <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
  {!readOnly&&<form onSubmit={save} className="h-fit space-y-3 rounded-xl bg-white p-4 shadow"><h3 className="font-bold">{f.id?'Edit item':'Add new'}</h3>
   {fields.map(x=><label key={x.k} className="block text-sm font-medium">{x.l}
    {x.t==='textarea'?<textarea className="inp mt-1" rows="3" value={f[x.k]||''} onChange={e=>setF({...f,[x.k]:e.target.value})}/>
    :x.t==='check'?<input type="checkbox" className="ml-2" checked={!!f[x.k]} onChange={e=>setF({...f,[x.k]:e.target.checked})}/>
    :x.t==='select'?<select className="inp mt-1" value={f[x.k]||x.o[0]} onChange={e=>setF({...f,[x.k]:e.target.value})}>{x.o.map(o=><option key={o}>{o}</option>)}</select>
    :x.t==='file'?<div><input type="file" accept={x.accept} className="mt-1 block text-xs" onChange={e=>pick(x.k,e.target.files[0])}/><input className="inp mt-1" placeholder="or paste URL (YouTube, mp4...)" value={f[x.k]||''} onChange={e=>setF({...f,[x.k]:e.target.value})}/></div>
    :<input className="inp mt-1" type={x.t==='number'?'number':'text'} value={f[x.k]??''} onChange={e=>setF({...f,[x.k]:e.target.value})}/>}</label>)}
   <button disabled={busy} className="btn w-full !py-2">{busy?'Uploading...':'Save'}</button>{f.id&&<button type="button" className="w-full text-sm underline" onClick={()=>setF({})}>Cancel edit</button>}</form>}
  <div className={`space-y-2 ${readOnly?'lg:col-span-2':''}`}>{rows.map(r=><div key={r.id} className="grid grid-cols-[minmax(0,1fr)_112px] items-center gap-3 rounded-xl bg-white p-3 shadow">
   <div className="min-w-0 text-sm">{readOnly?fields.map(x=><p key={x.k} className="break-words"><b>{x.l}:</b> {String(r[x.k]??'')}</p>):<><p className="truncate font-bold">{r[fields[0].k]}</p><p className="truncate text-ink/60">{r[fields[1]?.k]}</p></>}
    {(r.is_active===true||r.active===true)&&<span className="block text-xs font-bold text-peacock">ACTIVE</span>}</div>
   <div className="flex w-[112px] shrink-0 items-center justify-end gap-3 whitespace-nowrap">{!readOnly&&<button type="button" className="text-sm font-bold text-peacock" onClick={()=>setF(r)}>Edit</button>}<button type="button" className="text-sm font-bold text-red-600" onClick={()=>del(r.id)}>Delete</button></div></div>)}
   {!rows.length&&<p className="text-ink/60">Nothing here yet. Add the first item.</p>}</div></div>}
