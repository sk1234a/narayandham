import { useEffect, useState } from 'react'
import { supabase, DEFAULTS } from './supabase'
export function useSite(){
 const [s,setS]=useState(DEFAULTS)
 useEffect(()=>{supabase.from('site_settings').select('*').then(({data})=>{
  if(data) setS({...DEFAULTS,...Object.fromEntries(data.filter(r=>r.value!=='').map(r=>[r.key,r.value]))})})},[])
 return s }
export const inr=n=>n?'Rs '+Number(n).toLocaleString('en-IN'):'On request'
