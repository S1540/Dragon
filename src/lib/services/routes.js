// Public URLs live here so menus, cards, footer and sitemap stay consistent.
export const serviceRoutes = {
  frontend:'frontend-development', backend:'backend-development', apis:'api-development',
  database:'database-development', authentication:'authentication-development',
  'business-websites':'business-website-development', 'web-apps':'custom-web-app-development',
  redesign:'website-redesign', storefronts:'storefront-development',
  shopify:'shopify-development', woocommerce:'woocommerce-development', wordpress:'wordpress-development',
  'motion-websites':'animated-3d-websites', hosting:'website-deployment-maintenance',
  checkout:'payment-gateway-integration', 'store-operations':'ecommerce-inventory-integration',
  'meta-ads':'meta-ads', 'google-ads':'google-ads', 'chatgpt-ads':'chatgpt-ads',
  'marketplace-ads':'flipkart-ads', 'blinkit-ads':'blinkit-ads', measurement:'conversion-tracking',
  'social-media':'social-media-strategy', 'social-publishing':'social-media-management', community:'community-management',
  'brand-design':'brand-identity-design', 'ad-creatives':'ad-creative-design', 'video-editing':'video-editing',
  'video-generation':'video-generation', 'motion-design':'motion-graphics', 'ui-ux':'ui-ux-design',
  automation:'business-automation', 'app-planning':'mobile-app-mvp', 'app-development':'android-ios-development',
  'app-integrations':'mobile-app-integrations', 'app-release':'app-testing-release',
  'technical-seo':'technical-seo', 'content-seo':'on-page-seo', 'local-seo':'local-seo', geo:'generative-engine-optimization',
};
export const serviceHref = id => `/services/${serviceRoutes[id] || id}`;
