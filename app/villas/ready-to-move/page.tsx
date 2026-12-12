import PropertyListingClient from '@/components/PropertyListingClient';
import { getAllProperties } from '@/lib/properties';

export default function ReadyToMoveVillasPage() {
  const properties = getAllProperties().filter(
    (p) => p.propertyType === 'Villas' && p.category === 'ready-to-move'
  );

  return (
    <PropertyListingClient
      title="Ready to Move Villas in Chennai"
      breadcrumbLabel="Ready to Move Villas"
      properties={properties}
      showStatusFilter={false}
    />
  );
}
