import { Link } from 'react-router-dom'
import { useSite } from '../useSite'
export default function Footer(){
 const s=useSite()
 return <><footer className="bg-ink text-white/80"><div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
  <div><div className="flex items-center gap-3"><img src="/narayan-dham-mark.svg" alt="Narayan Dham" className="h-14 w-14 rounded-full bg-white p-1"/><h3 className="text-2xl text-white">{s.site_name}</h3></div><p className="mt-2 text-sm text-gold">{s.tagline}</p><p className="mt-3 max-w-sm text-sm">A joint venture of Jay Murti SK Developers Pvt. Ltd. and Jewar Lands Infracon Pvt. Ltd.</p></div>
  <div><h3 className="text-lg text-white">Explore</h3><ul className="mt-2 space-y-1 text-sm">{[['/','Home'],['/properties','Properties'],['/about','About'],['/brochures','Brochures & plans'],['/contact','Contact']].map(([t,l])=><li key={t}><Link className="hover:text-saffron" to={t}>{l}</Link></li>)}</ul></div>
  <div><h3 className="text-lg text-white">Visit and call</h3><p className="mt-2 text-sm">{s.site_address}</p><p className="text-sm">Office: {s.address}</p>
   <p className="mt-2 text-sm"><a href={`tel:${s.phone}`}>{s.phone}</a><br/><a href={`mailto:${s.email}`}>{s.email}</a></p></div></div>
  <div className="border-t border-white/10 py-4 text-center text-xs">© {new Date().getFullYear()} {s.site_name}. Plans and specifications are indicative. <Link to="/admin" className="opacity-40 hover:opacity-100">Admin</Link></div></footer>
  <a href={`https://wa.me/${s.whatsapp}?text=${encodeURIComponent('Hi, I am interested in Narayan Dham villas.')}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
   className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-2xl font-bold text-white shadow-xl transition hover:scale-110">
   <svg viewBox="0 0 24 24" className="h-8 w-8 fill-white"><path d="M12 2a10 10 0 0 0-8.600 15L2 22l5.200-1.400A10 10 0 1 0 12 2Zm5.200 14.200c-.2.600-1.300 1.200-1.800 1.200-.5.100-1 .2-3.200-.7-2.700-1.100-4.400-3.800-4.600-4-.1-.2-1.100-1.500-1.100-2.800s.7-2 1-2.300c.2-.3.500-.3.700-.3h.5c.2 0 .4 0 .6.500l.8 2c.1.200.1.300 0 .5l-.3.400-.4.400c-.1.200-.3.300-.1.600.2.300.8 1.300 1.700 2.100 1.200 1 2.100 1.300 2.400 1.500.3.100.4.100.6-.1l.8-1c.2-.2.400-.2.600-.1l1.900.9c.3.100.4.200.5.300.1.200.1.700-.1 1.300Z"/></svg></a>
  <a href={`tel:${s.phone}`} aria-label="Call us" className="fixed bottom-5 left-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-saffron text-2xl shadow-xl md:hidden">📞</a></>}
