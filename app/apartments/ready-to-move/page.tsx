import PropertyListingClient from '@/components/PropertyListingClient';
import { getAllProperties } from '@/lib/properties';

export default function ReadyToMoveApartmentsPage() {
  const properties = getAllProperties().filter(
    (p) => p.propertyType === 'Apartments' && p.category === 'ready-to-move'
  );

  return (
    <PropertyListingClient
      title="Ready to Move Apartments in Chennai"
      breadcrumbLabel="Ready to Move Apartments"
      properties={properties}
      showStatusFilter={false}
    />
  );
}
