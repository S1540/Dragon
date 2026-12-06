import { ImageResponse } from 'next/og';

export const alt = 'Dragon Media — websites, apps and marketing for small businesses';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function SocialImage() {
  return new ImageResponse(
    <div style={{ width:'100%', height:'100%', display:'flex', flexDirection:'column', justifyContent:'space-between', padding:70, background:'#070e15', color:'#dce7ef', fontFamily:'sans-serif', borderBottom:'8px solid #16d9e8' }}>
      <div style={{ display:'flex', alignItems:'center', gap:20 }}><span style={{ color:'#16d9e8', fontSize:48, fontWeight:700 }}>DM</span><span style={{ fontSize:28 }}>Dragon Media</span></div>
      <div style={{ display:'flex', flexDirection:'column', gap:20 }}><span style={{ fontSize:66, fontWeight:700, lineHeight:1.1 }}>Digital services for<br />growing businesses.</span><span style={{ fontSize:27, color:'#a9c2d0' }}>Websites · Online stores · Mobile apps · Marketing · SEO</span></div>
      <div style={{ display:'flex', justifyContent:'space-between', fontSize:23, color:'#85e3ea' }}><span>Flexible scope. Transparent estimates.</span><span>dragonmedia.co.in</span></div>
    </div>, size,
  );
}
