import { notFound } from 'next/navigation';
import { getApartments } from '@/lib/apartments';
import { getAllProperties, getBuilders } from '@/lib/properties';
import PropertyDetailClient from '@/components/PropertyDetailClient';

export async function generateStaticParams() {
  return getApartments().map((apt) => ({ slug: apt.slug }));
}

export default function ApartmentDetailPage({ params }: { params: { slug: string } }) {
  const property = getAllProperties().find(
    (p) => p.propertyType === 'Apartments' && p.slug === params.slug
  );
  if (!property) notFound();

  const builderInfo = getBuilders().find((b) => b.name === property.builder);
  const backHref =
    property.category === 'new-launch'
      ? '/apartments/new-launches'
      : property.category === 'ready-to-move'
      ? '/apartments/ready-to-move'
      : '/apartments/ongoing';

  return (
    <PropertyDetailClient
      property={property}
      builderInfo={builderInfo}
      backHref={backHref}
      backLabel="Apartments"
    />
  );
}
