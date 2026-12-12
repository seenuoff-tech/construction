import HomeClient from '@/components/HomeClient';
import { getAllProperties, getBuilders, getLocalitiesSummary } from '@/lib/properties';

export default function Home() {
  const properties = getAllProperties();
  const builders = getBuilders();
  const localities = getLocalitiesSummary(properties);

  return (
    <HomeClient
      properties={properties}
      builders={builders}
      localities={localities}
    />
  );
}
