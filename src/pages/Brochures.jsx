import { Link } from 'react-router-dom'

const files = [
  { title: 'Narayan Dham brochure', note: 'Project overview, villa features and community amenities.', file: 'narayan-dham-brochure.pdf', tag: 'PROJECT BROCHURE' },
  { title: 'Updated brochure · October 2026', note: 'The latest project brochure shared by the team.', file: 'narayan-dham-brochure-october-2026.pdf', tag: 'LATEST EDITION' },
  { title: 'Price list', note: 'Villa and plot pricing with applicable payment information.', file: 'narayan-dham-pricelist.pdf', tag: 'PRICING' },
  { title: 'Site layout', note: 'Explore the project layout and plotted community plan.', file: 'narayan-dham-layout.pdf', tag: 'SITE PLAN' },
  { title: 'Sonpura location', note: 'Location and route information for the project area.', file: 'sonpura-location.pdf', tag: 'LOCATION' },
]

export default function Brochures() {
  return <>
    <section className="relative overflow-hidden bg-ink px-4 py-16 text-center text-white md:py-20">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_#3e7975,_transparent_55%)]" />
      <div className="relative mx-auto max-w-3xl"><p className="text-xs font-bold uppercase tracking-[.24em] text-gold">Narayan Dham · project library</p><h1 className="mt-3 font-display text-4xl font-bold md:text-5xl">Plans for your next chapter</h1><p className="mx-auto mt-4 max-w-xl text-white/75">Browse the project brochures, price list, site layout and location guide. Open a document or save a copy for later.</p></div>
    </section>
    <section className="mx-auto max-w-7xl px-4 py-12 md:py-16"><div className="grid gap-6 lg:grid-cols-2">
      {files.map((item, index) => <article key={item.file} className={`overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-ink/10 ${index === 0 ? 'lg:col-span-2' : ''}`}>
        <div className="flex flex-col justify-between gap-4 border-b border-ink/10 p-5 sm:flex-row sm:items-center sm:p-6"><div><p className="text-[11px] font-bold tracking-[.18em] text-peacock">{item.tag}</p><h2 className="mt-1 font-display text-2xl font-bold text-ink">{item.title}</h2><p className="mt-1 text-sm text-ink/65">{item.note}</p></div><a className="btn shrink-0 !px-5 !py-2.5" href={`/brochures/${item.file}`} target="_blank" rel="noreferrer">Open PDF <span className="ml-2">↗</span></a></div>
        <iframe title={item.title} src={`/brochures/${item.file}#view=FitH`} className={`block w-full bg-[#ece9e1] ${index === 0 ? 'h-[min(76vh,820px)]' : 'h-[min(62vh,620px)]'}`} loading={index > 1 ? 'lazy' : 'eager'} />
      </article>)}
    </div><p className="mt-6 text-xs text-ink/50">Images, plans and prices shown in these documents are provided by the project team; please confirm current availability and final terms with our sales office.</p><div className="mt-8 text-center"><Link to="/contact" className="btn">Ask us about a site visit</Link></div></section>
  </>
}
