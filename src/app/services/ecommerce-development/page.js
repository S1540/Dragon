import ServiceDetailPage, { serviceMetadata } from '@/components/services/ServiceDetailPage';

export const metadata = serviceMetadata('ecommerce-development');
export default function Page() { return <ServiceDetailPage slug="ecommerce-development" />; }
