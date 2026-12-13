import { Suspense } from 'react';
import { cookies } from 'next/headers';
import ThankYouExperience from '@/components/enquiry/ThankYouExperience';
import { pageMetadata } from '@/lib/site';
import './thank-you.css';

export const metadata={...pageMetadata('Your Enquiry | Dragon Media','Enquiry confirmation and next steps for your Dragon Media project.','/thank-you'),robots:{index:false,follow:true}};
async function Receipt(){
 const jar=await cookies();
 const receipt=jar.get('dm-enquiry-received')?.value;
 return <ThankYouExperience confirmed={Boolean(receipt && /^[a-f0-9-]{36}$/i.test(receipt))}/>;
}
export default function Page(){return <Suspense fallback={<main className="thankyou-loading" aria-busy="true">Preparing your confirmation…</main>}><Receipt/></Suspense>;}
