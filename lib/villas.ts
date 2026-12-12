import fs from 'fs';
import path from 'path';
import villaData from '../data/villas.json';

export interface Villa {
  slug: string;
  name: string;
  projectName?: string;
  builder?: string;
  aboutText: string;
  images: string[];
  pdf: string | null;
  location?: string;
  type?: string;
  sizeRange?: string;
  approvals?: string;
  reraApproved?: boolean;
  handOverDate?: string;
  launchDate?: string;
  price?: string;
  floors?: string;
  projectSize?: string;
  totalUnits?: string;
  facing?: string;
  category?: 'ongoing' | 'new-launch' | 'ready-to-move';
  propertyType?: 'Villas';
}

export function getVillas(): Villa[] {
  const villaDir = path.join(process.cwd(), 'public', 'villas_data');
  const hasDir = fs.existsSync(villaDir);

  let folders: string[] = [];
  if (hasDir) {
    folders = fs.readdirSync(villaDir).filter(item =>
      fs.statSync(path.join(villaDir, item)).isDirectory()
    );
  }

  const slugCount: Record<string, number> = {};

  return (villaData as any[]).map(meta => {
    let baseSlug = String(meta.name || 'property')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    if (!baseSlug) baseSlug = 'property';

    if (slugCount[baseSlug] === undefined) {
      slugCount[baseSlug] = 1;
    } else {
      slugCount[baseSlug]++;
      baseSlug = `${baseSlug}-${slugCount[baseSlug]}`;
    }
    const slug = baseSlug;

    let aboutText = '';
    let images: string[] = [];
    let pdf: string | null = null;

    let matchingFolder: string | undefined = meta.folderName && folders.includes(meta.folderName)
      ? meta.folderName
      : undefined;

    if (!matchingFolder) {
      const mNameClean = String(meta.name || '').replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
      matchingFolder = folders.find(folderName => {
        const folderClean = folderName.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
        return folderClean === mNameClean || folderClean.includes(mNameClean) || mNameClean.includes(folderClean);
      });
    }

    if (matchingFolder) {
      const folderPath = path.join(villaDir, matchingFolder);
      const aboutPath = path.join(folderPath, 'ABOUT.txt');
      if (fs.existsSync(aboutPath)) {
        aboutText = fs.readFileSync(aboutPath, 'utf8').replace(/[🌟🔗📍]/g, '');
      }

      const files = fs.readdirSync(folderPath);
      images = files
        .filter(f => /\.(jpg|jpeg|png|gif|webp|avif)$/i.test(f))
        .map(f => `/villas_data/${encodeURIComponent(matchingFolder!)}/${encodeURIComponent(f)}`);

      const pdfFile = files.find(f => f.toLowerCase().endsWith('.pdf'));
      if (pdfFile) {
        pdf = `/villas_data/${encodeURIComponent(matchingFolder)}/${encodeURIComponent(pdfFile)}`;
      }
    }

    return {
      slug,
      name: meta.name || 'Unknown',
      projectName: meta.projectName || meta.name,
      builder: meta.builder || String(meta.name || '').split(' ')[0],
      aboutText,
      images,
      pdf,
      location: meta.location || 'Chennai',
      type: meta.type || 'Various',
      sizeRange: meta.size || 'Various Sizes',
      approvals: meta.approvals || 'Pending',
      reraApproved: Boolean(meta.reraApproved ?? /RERA/i.test(meta.approvals || '')),
      handOverDate: meta.handover || 'TBD',
      launchDate: meta.launch || '',
      price: meta.price || 'Price on Request',
      floors: meta.floors || '',
      projectSize: meta.projectSize || '',
      totalUnits: String(meta.totalUnits || ''),
      facing: meta.facing || '',
      category: (meta.category || 'ongoing') as 'ongoing' | 'new-launch' | 'ready-to-move',
      propertyType: 'Villas',
    };
  });
}

export function getVillaBySlug(slug: string): Villa | undefined {
  return getVillas().find(v => v.slug === slug);
}
