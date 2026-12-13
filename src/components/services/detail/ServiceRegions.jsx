import { regions } from '@/lib/services/catalog';

export default function ServiceRegions({ title }) {
 return <section className="service-guide-section service-regions" aria-labelledby="regional-heading">
  <div className="service-section-heading"><p className="service-eyebrow">YOUR SERVICE / YOUR MARKET</p><h2 id="regional-heading">Built around your audience.</h2><p>{title} for businesses across Delhi NCR. Share your city, audience and project goals so the scope reflects the people you want to reach.</p></div>
  <div className="service-region-grid">{regions.map((region,index) => <article className="service-region-card" data-reveal="up" key={region.name}><span className="service-region-number">0{index+1} / {region.name}</span><h3>{title} in {region.name}</h3><p>{region.focus}</p><span className="service-region-audience">{region.audience}</span></article>)}</div>
 </section>;
}
