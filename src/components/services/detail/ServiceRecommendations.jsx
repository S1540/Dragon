import RelatedCarousel from './RelatedCarousel';
import { findSpecialistById } from '@/lib/services/catalog';

const parentRecommendations = {
 web:['frontend','backend','apis','database','authentication','motion-websites'],
 commerce:['shopify','woocommerce','storefronts','checkout','store-operations'],
 mobile:['app-planning','app-development','app-integrations','app-release'],
 marketing:['google-ads','meta-ads','measurement','ad-creatives','business-websites'],
 creative:['brand-design','ui-ux','video-generation','motion-design','automation'],
 seo:['technical-seo','content-seo','local-seo','geo'],
};
export default function ServiceRecommendations({ ids, category }) {
 const items = (ids || parentRecommendations[category] || []).map(findSpecialistById).filter(Boolean).map(({href,title,description}) => ({href,title,description}));
 return <RelatedCarousel items={items} />;
}
