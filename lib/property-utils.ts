export interface UnifiedProperty {
  slug: string;
  name: string;
  projectName?: string;
  builder: string;
  aboutText: string;
  images: string[];
  pdf: string | null;
  location: string;
  type: string;
  sizeRange: string;
  approvals: string;
  reraApproved: boolean;
  handOverDate: string;
  price: string;
  floors?: string;
  projectSize?: string;
  totalUnits?: string;
  facing?: string;
  category: 'ongoing' | 'new-launch' | 'ready-to-move';
  propertyType: 'Apartments' | 'Villas' | 'Plots';
  href: string;
}

export interface BuilderInfo {
  name: string;
  slug: string;
  intro: string;
  projectCount: number;
}

export function formatDisplayPrice(price?: string): string {
  if (!price || /price on request/i.test(price)) return 'Price on Request';
  const cleaned = price.replace(/^Rs\.?\s*/i, '').replace(/₹\s*/g, '').trim();
  if (!cleaned) return 'Price on Request';
  if (/onwards/i.test(cleaned)) {
    const base = cleaned.replace(/\*?\s*onwards\.?/i, '').trim();
    return `₹ ${base}* Onwards`;
  }
  return `₹ ${cleaned}`;
}
