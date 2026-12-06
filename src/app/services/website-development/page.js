import ServiceDetailPage, { serviceMetadata } from '@/components/services/ServiceDetailPage';

export const metadata = serviceMetadata('website-development');
export default function Page() { return <ServiceDetailPage slug="website-development" />; }
