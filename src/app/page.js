import Hero from "@/components/Hero";
import StructuredData from '@/components/StructuredData';
import { catalogSchema } from '@/lib/structured-data';
import { site, pageMetadata } from '@/lib/site';

export const metadata = pageMetadata(site.title, site.description, '/');
export default function Home() { return <><StructuredData data={catalogSchema()} /><Hero /></>; }
