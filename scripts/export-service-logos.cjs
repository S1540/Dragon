const fs=require('node:fs');
const path=require('node:path');
const icons=require('simple-icons');
const names=['Expo','Render','Graphql','Nextdotjs','React','Javascript','Typescript','Tailwindcss','Nodedotjs','Postgresql','Mongodb','Redis','Shopify','Woocommerce','Wordpress','Stripe','Paypal','Googleads','Googleanalytics','Googlesearchconsole','Googletagmanager','Google','Meta','Instagram','Facebook','Youtube','Figma','Blender','Davinciresolve','Android','Apple','Firebase','Supabase','Auth0','N8n','Docker','Vercel','Github','Html5','Css','Postman'];
const directory=path.join(__dirname,'../public/brands');
fs.mkdirSync(directory,{recursive:true});
const attribution=['# Service illustration logos','','SVG paths from the pinned Simple Icons package. Logos identify relevant technologies/platforms; they do not imply certification or partnership. Brand marks remain the property of their owners.',''];
for(const name of names){
 const icon=icons['si'+name];
 if(!icon)throw new Error(`Missing real logo: ${name}`);
 const color=['000000','181717','1A1A1A','412991'].includes(icon.hex)?'E3EEF1':icon.hex;
 fs.writeFileSync(path.join(directory,icon.slug+'.svg'),`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" role="img"><title>${icon.title.replaceAll('&','&amp;')}</title><path fill="#${color}" d="${icon.path}"/></svg>`);
 attribution.push(`- ${icon.title}: ${icon.source}${icon.guidelines ? ` | Guidelines: ${icon.guidelines}`:''}`);
}
fs.writeFileSync(path.join(directory,'ATTRIBUTION.md'),attribution.join('\n')+'\n');
console.log(`Exported ${names.length} local brand SVGs.`);
