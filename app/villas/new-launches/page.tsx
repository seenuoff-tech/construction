import PropertyListingClient from '@/components/PropertyListingClient';
import { getAllProperties } from '@/lib/properties';

export default function NewLaunchVillasPage() {
  const properties = getAllProperties().filter(
    (p) => p.propertyType === 'Villas' && p.category === 'new-launch'
  );

  return (
    <PropertyListingClient
      title="New Launch Villas in Chennai"
      breadcrumbLabel="New Launch Villas"
      properties={properties}
      showStatusFilter={false}
    />
  );
}
