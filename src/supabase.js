import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

if (!supabaseConfigured) {
  console.warn('Supabase is not configured. Copy .env.example to .env and add your project URL and anon key.')
}

export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-key'
)
export const DEFAULTS = {
 site_name:'Narayan Dham', tagline:'A Home for a Brighter Tomorrow',
 hero_title:'Your 3 BHK villa in Greater Noida West', hero_sub:'Sector 12, Sunpura. Gated society, wide roads, 24x7 security. Villas from Rs 84.15 Lakh.',
 phone:'+91 9999999999', whatsapp:'919999999999', email:'info@jewarlands.com',
 address:'B-135, Ground Floor, Sector-2, Noida, UP-201301', site_address:'Sunpura, Sector 12, Greater Noida West',
 video_title:'Site walkthrough', live_on:'false', live_url:'',
 about:'Narayan Dham is a joint venture of Jay Murti SK Developers Pvt. Ltd. and Jewar Lands Infracon Pvt. Ltd. We build gated villa communities for families who want space, privacy and a connected address.',
 map_url:'' }
