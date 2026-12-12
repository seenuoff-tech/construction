import PropertyListingClient from '@/components/PropertyListingClient';
import { getAllProperties } from '@/lib/properties';

export default function OngoingVillasPage() {
  const properties = getAllProperties().filter(
    (p) => p.propertyType === 'Villas' && p.category === 'ongoing'
  );

  return (
    <PropertyListingClient
      title="Ongoing Villas in Chennai"
      breadcrumbLabel="Ongoing Villas"
      properties={properties}
      showStatusFilter={false}
    />
  );
}
