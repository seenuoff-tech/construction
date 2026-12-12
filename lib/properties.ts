import { getApartments } from './apartments';
import { getVillas } from './villas';
import { getPlots } from './plots';
import buildersData from '../data/builders.json';
import { UnifiedProperty, BuilderInfo, formatDisplayPrice } from './property-utils';

export type { UnifiedProperty, BuilderInfo };
export { formatDisplayPrice };

export function getAllProperties(): UnifiedProperty[] {
  const apts = getApartments().map(a => ({
    ...a,
    builder: a.builder || a.name.split(' ')[0],
    location: a.location || 'Chennai',
    type: a.type || 'Various',
    sizeRange: a.sizeRange || 'Various Sizes',
    approvals: a.approvals || 'Pending',
    reraApproved: Boolean(a.reraApproved),
    handOverDate: a.handOverDate || 'TBD',
    price: a.price || 'Price on Request',
    category: (a.category || 'ongoing') as 'ongoing' | 'new-launch' | 'ready-to-move',
    propertyType: 'Apartments' as const,
    href: `/apartments/${a.slug}`,
  }));

  const villas = getVillas().map(v => ({
    ...v,
    builder: v.builder || v.name.split(' ')[0],
    location: v.location || 'Chennai',
    type: v.type || 'Various',
    sizeRange: v.sizeRange || 'Various Sizes',
    approvals: v.approvals || 'Pending',
    reraApproved: Boolean(v.reraApproved),
    handOverDate: v.handOverDate || 'TBD',
    price: v.price || 'Price on Request',
    category: (v.category || 'ongoing') as 'ongoing' | 'new-launch' | 'ready-to-move',
    propertyType: 'Villas' as const,
    href: `/villas/${v.slug}`,
  }));

  const plots = getPlots().map(p => ({
    ...p,
    builder: p.builder || p.name.split(' ')[0],
    location: p.location || 'Chennai',
    type: p.type || 'Residential Plots',
    sizeRange: p.sizeRange || 'Various Sizes',
    approvals: p.approvals || 'Pending',
    reraApproved: Boolean(p.reraApproved),
    handOverDate: p.handOverDate || 'RTB',
    price: p.price || 'Price on Request',
    category: (p.category || 'ready-to-move') as 'ongoing' | 'new-launch' | 'ready-to-move',
    propertyType: 'Plots' as const,
    href: `/plots/${p.slug}`,
  }));

  return [...apts, ...villas, ...plots];
}

export function getBuilders(): BuilderInfo[] {
  return buildersData as BuilderInfo[];
}

export function getLocalitiesSummary(properties: UnifiedProperty[]) {
  const counts: Record<string, { name: string; count: number; image: string }> = {};
  for (const p of properties) {
    // Normalize primary locality token (before comma)
    const raw = (p.location || 'Chennai').split(',')[0].split('(')[0].trim();
    if (!raw || raw.length < 2) continue;
    const key = raw.toUpperCase();
    if (!counts[key]) {
      counts[key] = {
        name: raw.replace(/\b\w+/g, w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()),
        count: 0,
        image: p.images && p.images.length > 0 ? p.images[0] : '/default-building.jpg',
      };
    }
    counts[key].count++;
    if (counts[key].image === '/default-building.jpg' && p.images && p.images.length > 0) {
      counts[key].image = p.images[0];
    }
  }
  return Object.values(counts).sort((a, b) => b.count - a.count);
}
