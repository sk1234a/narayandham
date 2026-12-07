import { inr } from '../useSite'
export default function PropertyCard({p,s}){
 const msg=encodeURIComponent(`Hi, I want details of ${p.title}${p.plot_no?' (Plot '+p.plot_no+')':''}.`)
 return <article className="overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-ink/5">
  <div className="relative h-52 bg-gradient-to-br from-peacock to-ink">
   {p.image_url&&<img src={p.image_url} alt={p.title} className="h-full w-full object-cover" loading="lazy"/>}
   <span className="absolute left-3 top-3 rounded-full bg-saffron px-3 py-1 text-xs font-bold text-white">{p.type==='villa'?'Villa':'Plot'}</span>
   <span className={`absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-bold ${p.status==='available'?'bg-white text-peacock':'bg-ink text-white'}`}>{p.status}</span></div>
  <div className="p-5"><h3 className="text-xl font-bold">{p.title}</h3>
   <p className="text-sm text-ink/70">{[p.size_sq_yd&&p.size_sq_yd+' sq.yd',p.area_sqft&&p.area_sqft+' sq.ft',p.bedrooms&&p.bedrooms+' BHK'].filter(Boolean).join(' | ')}</p>
   {p.description&&<p className="mt-2 text-sm text-ink/80">{p.description}</p>}
   <p className="mt-3 font-display text-2xl font-bold text-saffron">{inr(p.price)}<span className="ml-1 font-sans text-xs font-medium text-ink/60">+ 5% GST</span></p>
   <a href={`https://wa.me/${s.whatsapp}?text=${msg}`} target="_blank" rel="noreferrer" className="btn mt-4 w-full">Enquire on WhatsApp</a></div></article>}
