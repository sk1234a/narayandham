import { useEffect, useState } from 'react'
import { supabase } from '../supabase'
const yt=u=>{const m=u.match(/(?:youtu\.be\/|v=|live\/|embed\/)([\w-]{11})/);return m?`https://www.youtube.com/embed/${m[1]}?rel=0`:null}
const isFile=u=>/\.(mp4|webm|mov)(\?|$)/i.test(u)
export default function VideoSection({s}){
 const [v,setV]=useState(null)
 useEffect(()=>{supabase.from('videos').select('*').eq('is_active',true).order('created_at',{ascending:false}).limit(1).then(({data})=>setV(data?.[0]||null))},[])
 const live=s.live_on==='true'&&s.live_url
 const url=live?s.live_url:v?.url
 if(!url) return null
 const e=yt(url)
 return <section className="mx-auto max-w-5xl px-4 py-16"><div className="mb-6 flex items-center gap-3">
  <h2 className="text-3xl font-bold">{live?'Live from the site':(v?.title||s.video_title)}</h2>
  {live&&<span className="flex items-center gap-2 rounded-full bg-red-600 px-3 py-1 text-xs font-bold text-white"><i className="h-2 w-2 animate-pulse rounded-full bg-white"/>LIVE</span>}</div>
  <div className="aspect-video overflow-hidden rounded-2xl border-4 border-gold/40 bg-black shadow-2xl">
   {e?<iframe className="h-full w-full" src={e} title="Narayan Dham video" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen/>
   :isFile(url)?<video className="h-full w-full" src={url} controls playsInline/>
   :<iframe className="h-full w-full" src={url} title="Live stream" allowFullScreen/>}</div></section>}
