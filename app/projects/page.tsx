import PropertyListingClient from '@/components/PropertyListingClient';
import { getAllProperties } from '@/lib/properties';

export default function ProjectsPage() {
  const properties = getAllProperties();

  return (
    <PropertyListingClient
      title="All Properties in Chennai"
      subtitle={`Browse all ${properties.length} curated Apartments, Villas & Plots from top Chennai developers`}
      breadcrumbLabel="All Properties"
      properties={properties}
      showTypeFilter={true}
      showStatusFilter={true}
    />
  );
}
