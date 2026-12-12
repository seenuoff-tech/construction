import PropertyListingClient from '@/components/PropertyListingClient';
import { getAllProperties } from '@/lib/properties';

export default function NewLaunchApartmentsPage() {
  const properties = getAllProperties().filter(
    (p) => p.propertyType === 'Apartments' && p.category === 'new-launch'
  );

  return (
    <PropertyListingClient
      title="New Launch Apartments in Chennai"
      breadcrumbLabel="New Launch Apartments"
      properties={properties}
      showStatusFilter={false}
    />
  );
}
