const xlsx = require('xlsx');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const EXCEL_PATH = path.join(ROOT, 'WEBSITE AVR PROJECTS.xlsx');
const NEWW_DIR = path.join(ROOT, 'Neww');
const DATA_DIR = path.join(ROOT, 'data');

// Convert Excel serial date (e.g. 46539) to "MMM YYYY"
function formatPossession(val) {
  if (val === undefined || val === null || val === '') return 'TBD';
  const s = String(val).trim();
  if (/^\d{5}$/.test(s)) {
    const num = Number(s);
    if (num > 30000 && num < 60000) {
      const utcDays = Math.floor(num - 25569);
      const d = new Date(utcDays * 86400 * 1000);
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      return `${months[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
    }
  }
  return s;
}

function detectCategory(possession, approvals) {
  const combined = `${possession || ''} ${approvals || ''}`.toUpperCase();
  if (/PRE[\s-]*LAUNCH|PRE[\s-]*LUNCH|EOI|NEW[\s-]*LAUNCH/.test(combined)) {
    return 'new-launch';
  }
  if (/\bRTM\b|\bRTB\b|READY TO MOVE|READY TO OCCUPY/.test(combined)) {
    return 'ready-to-move';
  }
  return 'ongoing';
}

function cleanText(val) {
  return String(val || '').replace(/\s+/g, ' ').trim();
}

function normalizeBuilder(raw, sheet) {
  const b = cleanText(raw || sheet).toUpperCase();
  if (b === 'AMAARA' || sheet === 'AMARA') return 'AMAARA';
  if (b === 'GT BHARATHI' || b === 'GTB') return 'GT BHARATHI';
  if (b === 'MP' || sheet === 'MPD') return 'MP DEVELOPERS';
  if (b === 'PURVA') return 'PURAVANKARA';
  if (b === 'NU TECH' || b === 'NU -TECH') return 'NU TECH';
  if (b === 'SAMEERA' || sheet === 'SAMEERA FOUNDATION') return 'SAMEERA';
  return b;
}

function parseExcel() {
  const wb = xlsx.readFile(EXCEL_PATH);
  const apartments = [];
  const villas = [];
  const plots = [];

  for (const sheetName of wb.SheetNames) {
    const rows = xlsx.utils.sheet_to_json(wb.Sheets[sheetName], { header: 1, defval: '' });
    let section = 'APARTMENT';
    let headers = [];

    for (let i = 0; i < rows.length; i++) {
      const r = rows[i].map(c => cleanText(c));
      if (!r.some(Boolean)) continue;

      const nonEmpty = r.filter(Boolean);
      const upperJoined = nonEmpty.join(' ').toUpperCase();

      // Detect section dividers like ["", "VILLA"] or ["PLOTS"]
      if (nonEmpty.length === 1 && /^(VILLA|VILLAS|PLOT|PLOTS)$/.test(upperJoined)) {
        section = upperJoined.startsWith('VILLA') ? 'VILLA' : 'PLOT';
        continue;
      }

      // Detect table header rows
      if (
        /^(BUILDER NAME|PROJECT NAME)$/i.test(r[0]) ||
        /^(BUILDER NAME|PROJECT NAME|PROJECTS)$/i.test(r[1])
      ) {
        headers = r.map(h => h.toUpperCase());
        continue;
      }

      // Map by header names if we have headers
      const getCol = (patterns) => {
        for (const p of patterns) {
          const idx = headers.findIndex(h => p.test(h));
          if (idx !== -1 && r[idx] !== undefined) return r[idx];
        }
        return '';
      };

      // Special case: AMARA has a second sub-row for ALAAYA (4BHK)
      if (sheetName === 'AMARA' && !r[1] && r[3] === '4BHK') {
        const prev = apartments[apartments.length - 1];
        if (prev) {
          prev.type = '3 & 4 BHK';
          prev.size = '2078 - 3329 SQFT';
          prev.price = 'Rs. 3.17 Cr Onwards';
        }
        continue;
      }

      let builder = '';
      let projectName = '';
      let location = '';
      let type = '';
      let size = '';
      let price = '';
      let possession = '';
      let approvals = '';
      let floors = '';
      let projectSize = '';
      let totalUnits = '';
      let facing = '';

      if (sheetName === 'ADITYARAM') {
        projectName = r[0];
        if (/VILLA/i.test(projectName)) {
          section = 'VILLA';
          builder = 'ADITYARAM';
          location = r[1];
          projectSize = r[2] ? `Land: ${r[2]} Sqft` : '';
          size = r[3];
          totalUnits = r[4];
          type = r[5];
          price = r[6];
          possession = formatPossession(r[7]);
          approvals = r[8];
        } else {
          builder = 'ADITYARAM';
          location = r[1];
          price = r[2];
          projectSize = r[3];
          totalUnits = r[4];
          size = r[5];
          approvals = r[6];
          possession = 'RTB';
        }
      } else if (sheetName === 'AMARA') {
        builder = normalizeBuilder(r[0], sheetName);
        projectName = r[1];
        location = r[2];
        type = r[3];
        size = r[4];
        price = r[5];
        possession = formatPossession(r[6]);
        approvals = r[7];
      } else {
        builder = normalizeBuilder(getCol([/^BUILDER/]) || r[0], sheetName);
        projectName = getCol([/^PROJECTS?$/, /^PROJECT NAME/]) || r[1];
        floors = getCol([/FLOORS/]);
        projectSize = getCol([/PROJECT SIZE/, /TOTAL AREA/]);
        totalUnits = getCol([/TOTAL UNIT/]);
        facing = getCol([/FACING/]);
        location = getCol([/LOCATON/, /LOCATION/]);
        type = getCol([/VARIANTS/, /TYPES?/]);
        size = getCol([/MIN.*MAX/, /MIN- MAX/]);
        price = getCol([/BOX PRICE/, /ACTUAL PRICE/]);
        possession = formatPossession(getCol([/POSSESION/, /POSSESSION/, /HANDOVER/]));
        approvals = getCol([/APPROVAL/]);
      }

      if (!projectName) continue;

      // Clean display name: include builder prefix if not already starting with builder
      const projUpper = projectName.toUpperCase();
      let displayName = projectName;
      if (sheetName === 'SOBHA' && projUpper.includes('OPPOSITE TO NOVOTEL')) {
        displayName = 'SOBHA SIRUSERI';
      }

      const fullName =
        projUpper.startsWith(builder.split(' ')[0]) || projUpper.startsWith('PROVIDENT')
          ? displayName
          : `${builder} ${displayName}`;

      const category = detectCategory(possession, approvals);
      const reraApproved = /RERA/i.test(`${approvals} ${possession}`);

      const entry = {
        name: fullName,
        projectName: displayName,
        builder,
        location: location || 'Chennai',
        type: type || (section === 'PLOT' ? 'Residential Plots' : 'Various'),
        size: size || 'Various Sizes',
        approvals: approvals || 'Pending',
        reraApproved,
        handover: possession || (section === 'PLOT' ? 'RTB' : 'TBD'),
        price: price || 'Price on Request',
        floors: floors || '',
        projectSize: projectSize || '',
        totalUnits: totalUnits || '',
        facing: facing || '',
        category,
      };

      if (section === 'VILLA') {
        villas.push(entry);
      } else if (section === 'PLOT') {
        plots.push(entry);
      } else {
        apartments.push(entry);
      }
    }
  }

  // Add the 3 Neww-only projects confirmed by the user
  apartments.push({
    name: 'MP DEVELOPERS PETALS',
    projectName: 'PETALS',
    builder: 'MP DEVELOPERS',
    location: 'KUNDRATHUR',
    type: '2 & 3 BHK',
    size: 'Various Sizes',
    approvals: 'RERA',
    reraApproved: true,
    handover: 'Ongoing',
    price: 'Price on Request',
    floors: '',
    projectSize: '',
    totalUnits: '',
    facing: '',
    category: 'ongoing',
  });

  apartments.push({
    name: 'MP DEVELOPERS THE WHITE HOUSE',
    projectName: 'THE WHITE HOUSE',
    builder: 'MP DEVELOPERS',
    location: 'MANAPAKKAM',
    type: '3 BHK Presidential Villaments',
    size: 'Various Sizes',
    approvals: 'RERA',
    reraApproved: true,
    handover: 'Ongoing',
    price: 'Price on Request',
    floors: '',
    projectSize: '',
    totalUnits: '36 UNITS',
    facing: '',
    category: 'ongoing',
  });

  plots.push({
    name: 'RADIANCE HIGHLANDS',
    projectName: 'HIGHLANDS',
    builder: 'RADIANCE',
    location: 'MAHINDRA WORLD CITY',
    type: 'Villa Plots',
    size: 'Various Sizes',
    approvals: 'DTCP',
    reraApproved: false,
    handover: 'Ready to Construct',
    price: 'Price on Request',
    floors: '',
    projectSize: '16 ACRES',
    totalUnits: '336 UNITS',
    facing: '',
    category: 'ready-to-move',
  });

  return { apartments, villas, plots };
}

function getAllNewwProjects() {
  const result = [];
  const builderIntros = {};
  if (!fs.existsSync(NEWW_DIR)) return { projects: result, builderIntros };

  for (const outer of fs.readdirSync(NEWW_DIR)) {
    const outerPath = path.join(NEWW_DIR, outer);
    if (!fs.statSync(outerPath).isDirectory()) continue;
    for (const inner of fs.readdirSync(outerPath)) {
      const innerPath = path.join(outerPath, inner);
      if (!fs.statSync(innerPath).isDirectory()) continue;

      const items = fs.readdirSync(innerPath);
      const bTxtFile = items.find(f => f.toLowerCase().endsWith('.txt'));
      if (bTxtFile) {
        builderIntros[inner.toUpperCase()] = fs.readFileSync(path.join(innerPath, bTxtFile), 'utf8').trim();
      }

      for (const projDir of items) {
        const projPath = path.join(innerPath, projDir);
        if (!fs.statSync(projPath).isDirectory()) continue;
        const files = fs.readdirSync(projPath);
        const imgs = files.filter(f => /\.(jpg|jpeg|png|webp|avif|gif)$/i.test(f));
        const txts = files.filter(f => /\.txt$/i.test(f));
        let about = '';
        if (txts.length > 0) {
          about = fs.readFileSync(path.join(projPath, txts[0]), 'utf8').trim();
        }
        result.push({
          builderFolder: inner.toUpperCase(),
          projectFolder: projDir,
          projPath,
          imgs,
          about,
        });
      }
    }
  }
  return { projects: result, builderIntros };
}

// Explicit mapping for known naming differences between Excel and Neww
const FOLDER_ALIASES = {
  'GARDENS OF GAIA': 'GARDEN OF GAIA',
  'ONE AAEROO': 'ONE AAERO PH 3',
  'SRINIVASA PALMS': 'BLUE BEACH SRINIVAS PALMS',
  'BEENA CLOVER': 'CLOVER',
  'RISING PALM': 'RISINGPALMS',
  'RUE RADIAL': 'RUE RADIALE',
  'VIRAAM II': 'VIRAAM',
  'AVARTA': 'AVARTA 2',
  'INARA VILLA': 'INARA',
  'GREEN BAY': 'GREEN BAY',
};

function normStr(s) {
  return String(s || '')
    .toUpperCase()
    .replace(/ - PLOTS| - VILLA| VILLA/g, '')
    .replace(/[^A-Z0-9]/g, '');
}

function syncAssets(datasets, newwProjects) {
  const typeFolders = {
    apartments: path.join(ROOT, 'public', 'apartments_data'),
    villas: path.join(ROOT, 'public', 'villas_data'),
    plots: path.join(ROOT, 'public', 'plots_data'),
  };

  Object.values(typeFolders).forEach(dir => {
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  });

  let matchedCount = 0;

  for (const [kind, list] of Object.entries(datasets)) {
    const basePublic = typeFolders[kind];
    const existingFolders = fs.readdirSync(basePublic).filter(f => fs.statSync(path.join(basePublic, f)).isDirectory());

    for (const item of list) {
      const pNorm = normStr(item.projectName);
      const bNorm = normStr(item.builder).slice(0, 4);

      // Find matching Neww folder
      const match = newwProjects.find(np => {
        let npClean = np.projectFolder.toUpperCase().replace(/ - PLOTS| - VILLA| VILLA/g, '').trim();
        if (FOLDER_ALIASES[npClean]) npClean = FOLDER_ALIASES[npClean];
        const npNorm = normStr(npClean);
        const nbNorm = normStr(np.builderFolder).slice(0, 4);

        const builderMatches =
          np.builderFolder.includes(bNorm) ||
          bNorm.includes(nbNorm) ||
          (item.builder === 'PROVIDENT HOUSING' && np.builderFolder.includes('PURAVANKARA')) ||
          (item.builder === 'MP DEVELOPERS' && np.builderFolder === 'MP') ||
          (item.builder === 'GT BHARATHI' && np.builderFolder === 'GTB');

        if (!builderMatches) return false;
        return npNorm === pNorm || npNorm.includes(pNorm) || pNorm.includes(npNorm);
      });

      if (match) {
        matchedCount++;
        // Use existing folder if one matches, else create one named cleanly after item.name
        const fullNorm = normStr(item.name);
        let targetFolderName = existingFolders.find(ef => {
          const efNorm = normStr(ef);
          return efNorm === fullNorm || efNorm.includes(pNorm) && efNorm.includes(bNorm);
        });
        if (!targetFolderName) {
          targetFolderName = item.name.replace(/[<>:"/\\|?*]/g, '').trim();
        }
        const targetDir = path.join(basePublic, targetFolderName);
        if (!fs.existsSync(targetDir)) fs.mkdirSync(targetDir, { recursive: true });

        // Copy images from Neww
        for (const img of match.imgs) {
          const srcImg = path.join(match.projPath, img);
          const dstImg = path.join(targetDir, img);
          fs.copyFileSync(srcImg, dstImg);
        }

        // Write ABOUT.txt from Neww
        if (match.about) {
          fs.writeFileSync(path.join(targetDir, 'ABOUT.txt'), match.about, 'utf8');
        }
        item.folderName = targetFolderName;
      }
    }
  }

  return matchedCount;
}

function buildBuildersFile(datasets, builderIntros) {
  const allItems = [...datasets.apartments, ...datasets.villas, ...datasets.plots];
  const map = {};

  for (const item of allItems) {
    const b = item.builder;
    if (!map[b]) {
      map[b] = {
        name: b,
        slug: b.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
        intro: '',
        projectCount: 0,
      };
    }
    map[b].projectCount++;
  }

  // Match builderIntros from Neww
  for (const bKey of Object.keys(map)) {
    const bNorm = normStr(bKey);
    const introKey = Object.keys(builderIntros).find(k => {
      const kNorm = normStr(k);
      return kNorm === bNorm || bNorm.includes(kNorm) || kNorm.includes(bNorm) ||
        (bKey === 'MP DEVELOPERS' && k === 'MP') ||
        (bKey === 'GT BHARATHI' && k === 'GTB');
    });
    if (introKey) {
      map[bKey].intro = builderIntros[introKey];
    }
  }

  // Merge PROVIDENT HOUSING under PURAVANKARA count or keep separate if needed
  return Object.values(map).sort((a, b) => b.projectCount - a.projectCount);
}

const datasets = parseExcel();
const { projects: newwProjects, builderIntros } = getAllNewwProjects();
const matched = syncAssets(datasets, newwProjects);
const builders = buildBuildersFile(datasets, builderIntros);

fs.writeFileSync(path.join(DATA_DIR, 'apartments.json'), JSON.stringify(datasets.apartments, null, 2));
fs.writeFileSync(path.join(DATA_DIR, 'villas.json'), JSON.stringify(datasets.villas, null, 2));
fs.writeFileSync(path.join(DATA_DIR, 'plots.json'), JSON.stringify(datasets.plots, null, 2));
fs.writeFileSync(path.join(DATA_DIR, 'builders.json'), JSON.stringify(builders, null, 2));

console.log('Sync Complete:');
console.log('Apartments:', datasets.apartments.length);
console.log('Villas:', datasets.villas.length);
console.log('Plots:', datasets.plots.length);
console.log('Builders:', builders.length);
console.log('Neww folders matched & copied:', matched, 'of', newwProjects.length);
