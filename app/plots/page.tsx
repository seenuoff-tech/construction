import PropertyListingClient from '@/components/PropertyListingClient';
import { getAllProperties } from '@/lib/properties';

export default function PlotsPage() {
  const properties = getAllProperties().filter((p) => p.propertyType === 'Plots');

  return (
    <PropertyListingClient
      title="Residential Plots in Chennai"
      breadcrumbLabel="Plots"
      properties={properties}
      showStatusFilter={true}
    />
  );
}
