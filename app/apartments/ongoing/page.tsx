import PropertyListingClient from '@/components/PropertyListingClient';
import { getAllProperties } from '@/lib/properties';

export default function OngoingApartmentsPage() {
  const properties = getAllProperties().filter(
    (p) => p.propertyType === 'Apartments' && p.category === 'ongoing'
  );

  return (
    <PropertyListingClient
      title="Ongoing Apartments in Chennai"
      breadcrumbLabel="Ongoing Apartments"
      properties={properties}
      showStatusFilter={false}
    />
  );
}
