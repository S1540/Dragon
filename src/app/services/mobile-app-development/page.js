import ServiceDetailPage, { serviceMetadata } from '@/components/services/ServiceDetailPage';

export const metadata = serviceMetadata('mobile-app-development');
export default function Page() { return <ServiceDetailPage slug="mobile-app-development" />; }
