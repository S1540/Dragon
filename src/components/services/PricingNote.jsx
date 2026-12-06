import { pricingHeading, pricingNote } from './data';

export default function PricingNote({ id }) {
  return <p id={id} className="service-pricing-note"><strong>{pricingHeading}</strong>{pricingNote}</p>;
}
