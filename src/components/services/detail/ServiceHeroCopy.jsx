import Link from "next/link";
import PricingNote from "../PricingNote";

export default function ServiceHeroCopy({ title, description, price }) {
 return <section className="dm-stage-copy" aria-labelledby="service-title">
  <div className="dm-stage-heading">
   <h1 id="service-title">{title}</h1>
   <div className="dm-web-intro">
    <p>{description}</p>
    <PricingNote id="service-pricing-note" />
   </div>
  </div>
  <div className="dm-stage-actions">
   {price && <span>From <strong>{price}</strong></span>}
   <Link className="service-button" href="/#project">Discuss your project ?</Link>
  </div>
 </section>;
}
