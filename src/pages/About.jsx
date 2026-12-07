import { useSite } from '../useSite'
export default function About(){
 const s=useSite()
 return <><section className="bg-gradient-to-br from-ink to-peacock py-16 text-center text-white"><h1 className="text-4xl font-bold md:text-5xl">About {s.site_name}</h1><p className="mt-2 text-gold">{s.tagline}</p></section>
  <section className="mx-auto max-w-4xl px-4 py-12"><p className="text-lg leading-relaxed">{s.about}</p>
   <div className="mt-10 grid gap-6 md:grid-cols-2">{[['Jay Murti SK Developers Pvt. Ltd.','Joint venture partner'],['Jewar Lands Infracon Pvt. Ltd.','Joint venture partner. B-135, Sector-2, Noida']].map(([a,b])=><div key={a} className="rounded-2xl bg-white p-6 shadow ring-1 ring-gold/30"><h3 className="text-xl font-bold">{a}</h3><p className="text-sm text-ink/70">{b}</p></div>)}</div>
   <h2 className="mt-12 text-3xl font-bold">Why families pick Narayan Dham</h2>
   <ul className="mt-4 space-y-2">{['Spacious 3 BHK independent villa with private car parking','Natural light and ventilation in every room','Gated community with CCTV and 24x7 security','Growing residential corridor with schools, markets and hospitals nearby','Layout with 22 ft and 20 ft wide roads'].map(x=><li key={x} className="border-l-4 border-saffron pl-3">{x}</li>)}</ul></section></>}
