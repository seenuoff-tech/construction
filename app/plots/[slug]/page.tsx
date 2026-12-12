import { notFound } from 'next/navigation';
import { getPlots } from '@/lib/plots';
import { getAllProperties, getBuilders } from '@/lib/properties';
import PropertyDetailClient from '@/components/PropertyDetailClient';

export async function generateStaticParams() {
  return getPlots().map((p) => ({ slug: p.slug }));
}

export default function PlotDetailPage({ params }: { params: { slug: string } }) {
  const property = getAllProperties().find(
    (p) => p.propertyType === 'Plots' && p.slug === params.slug
  );
  if (!property) notFound();

  const builderInfo = getBuilders().find((b) => b.name === property.builder);

  return (
    <PropertyDetailClient
      property={property}
      builderInfo={builderInfo}
      backHref="/plots"
      backLabel="Plots"
    />
  );
}
