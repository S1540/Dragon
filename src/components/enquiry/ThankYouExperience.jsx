"use client";
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { openEnquiry } from '@/lib/enquiry';
const ThankYouScene=dynamic(()=>import('./ThankYouScene'),{ssr:false,loading:()=> <div className="thankyou-scene-loading" aria-hidden="true">✓</div>});

export default function ThankYouExperience({confirmed}){
 return <main className="thankyou-page" id="thankyou-content"><Link href="/" className="thankyou-brand">DRAGON MEDIA</Link>{confirmed?<><ThankYouScene/><p className="thankyou-kicker">RECEIVED. WITH THANKS.</p><h1>Your next chapter<br /><em>starts here.</em></h1><p className="thankyou-description">Your enquiry has been received. Thank you for sharing your plans with us. We’ll review your requirements and contact you using the details you provided.</p><ol className="thankyou-next"><li data-complete="true"><span>01</span><div><strong>Enquiry received</strong><p>Your details are with us.</p></div></li><li><span>02</span><div><strong>We review your brief</strong><p>Goals, scope and priorities.</p></div></li><li><span>03</span><div><strong>A conversation</strong><p>Agree the right next step.</p></div></li></ol><div className="thankyou-actions"><Link href="/" className="thankyou-primary">Back to home ↗</Link><Link href="/services">Explore our services →</Link></div></>:<div className="thankyou-start"><p className="thankyou-kicker">LET’S START WITH YOUR IDEA</p><h1>Something good<br /><em>begins here.</em></h1><p className="thankyou-description">Tell us what you’re planning. Once your enquiry is submitted successfully, your confirmation will appear here.</p><button className="thankyou-primary" onClick={()=>openEnquiry()}>Share your project ↗</button><Link href="/">Return to home</Link></div>}</main>;
}
