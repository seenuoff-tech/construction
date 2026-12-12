import { notFound } from 'next/navigation';
import { getVillas } from '@/lib/villas';
import { getAllProperties, getBuilders } from '@/lib/properties';
import PropertyDetailClient from '@/components/PropertyDetailClient';

export async function generateStaticParams() {
  return getVillas().map((v) => ({ slug: v.slug }));
}

export default function VillaDetailPage({ params }: { params: { slug: string } }) {
  const property = getAllProperties().find(
    (p) => p.propertyType === 'Villas' && p.slug === params.slug
  );
  if (!property) notFound();

  const builderInfo = getBuilders().find((b) => b.name === property.builder);
  const backHref =
    property.category === 'new-launch'
      ? '/villas/new-launches'
      : property.category === 'ready-to-move'
      ? '/villas/ready-to-move'
      : '/villas/ongoing';

  return (
    <PropertyDetailClient
      property={property}
      builderInfo={builderInfo}
      backHref={backHref}
      backLabel="Villas"
    />
  );
}
