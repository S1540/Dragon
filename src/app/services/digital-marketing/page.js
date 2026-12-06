import ServiceDetailPage, { serviceMetadata } from '@/components/services/ServiceDetailPage';

export const metadata = serviceMetadata('digital-marketing');
export default function Page() { return <ServiceDetailPage slug="digital-marketing" />; }
