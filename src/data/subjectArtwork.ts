export const SELF_HOSTED_SUBJECT_COVERS: Record<string, string> = {
  Mathematics: '/assets/images/subject_math_art_1796735881133.jpg',
  Physics: '/assets/images/subject_physics_art_1796735882710.jpg',
  Chemistry: '/assets/images/subject_chemistry_art_1796735882389.jpg',
  Biology: '/assets/images/subject_biology_art_1796735881341.jpg',
  'Computer Science': '/assets/images/subject_cs_art_1796735882514.jpg',
  Geography: '/assets/images/subject_geography_art_1796735883004.jpg',
  History: '/assets/subjects/history.svg',
  English: '/assets/subjects/english.svg',
  Economics: '/assets/subjects/economics.svg',
  Accounting: '/assets/subjects/accounting.svg',
  'Business Studies': '/assets/subjects/business.svg',
  Agriculture: '/assets/subjects/agriculture.svg',
  Literature: '/assets/subjects/literature.svg',
  'Combined Science': '/assets/subjects/combined_science.svg',
  Statistics: '/assets/subjects/statistics.svg',
  'Religious Studies': '/assets/subjects/religious_studies.svg',
  Sociology: '/assets/subjects/sociology.svg',
  'Design & Technology': '/assets/subjects/design.svg',
  'Art & Design': '/assets/subjects/art.svg',
  Shona: '/assets/subjects/shona.svg',
};

export function getSubjectArtwork(subject: string): string {
  const normalized = subject.trim().toLowerCase();
  for (const [key, url] of Object.entries(SELF_HOSTED_SUBJECT_COVERS)) {
    if (key.toLowerCase() === normalized) return url;
  }
  if (normalized.includes('stat') || normalized.includes('probab')) {
    return SELF_HOSTED_SUBJECT_COVERS.Statistics;
  }
  if (normalized.includes('math') || normalized.includes('calc') || normalized.includes('algebra')) {
    return SELF_HOSTED_SUBJECT_COVERS.Mathematics;
  }
  if (normalized.includes('combined')) {
    return SELF_HOSTED_SUBJECT_COVERS['Combined Science'];
  }
  if (normalized.includes('phys') || normalized.includes('mech') || normalized.includes('optic')) {
    return SELF_HOSTED_SUBJECT_COVERS.Physics;
  }
  if (normalized.includes('chem') || normalized.includes('mol') || normalized.includes('acid')) {
    return SELF_HOSTED_SUBJECT_COVERS.Chemistry;
  }
  if (
    normalized.includes('bio') ||
    normalized.includes('anat') ||
    normalized.includes('heart') ||
    normalized.includes('cell')
  ) {
    return SELF_HOSTED_SUBJECT_COVERS.Biology;
  }
  if (normalized.includes('comp') || normalized.includes('code') || normalized.includes('algo')) {
    return SELF_HOSTED_SUBJECT_COVERS['Computer Science'];
  }
  if (normalized.includes('geo') || normalized.includes('earth') || normalized.includes('climate')) {
    return SELF_HOSTED_SUBJECT_COVERS.Geography;
  }
  if (normalized.includes('hist')) {
    return SELF_HOSTED_SUBJECT_COVERS.History;
  }
  if (normalized.includes('lit')) {
    return SELF_HOSTED_SUBJECT_COVERS.Literature;
  }
  if (normalized.includes('eng') || normalized.includes('gramm') || normalized.includes('essay')) {
    return SELF_HOSTED_SUBJECT_COVERS.English;
  }
  if (normalized.includes('account') || normalized.includes('ledger') || normalized.includes('bookkeep')) {
    return SELF_HOSTED_SUBJECT_COVERS.Accounting;
  }
  if (normalized.includes('busin') || normalized.includes('commerce') || normalized.includes('manage')) {
    return SELF_HOSTED_SUBJECT_COVERS['Business Studies'];
  }
  if (normalized.includes('econ') || normalized.includes('market')) {
    return SELF_HOSTED_SUBJECT_COVERS.Economics;
  }
  if (normalized.includes('agric') || normalized.includes('crop') || normalized.includes('soil')) {
    return SELF_HOSTED_SUBJECT_COVERS.Agriculture;
  }
  if (normalized.includes('relig') || normalized.includes('divin') || normalized.includes('theol')) {
    return SELF_HOSTED_SUBJECT_COVERS['Religious Studies'];
  }
  if (normalized.includes('socio')) {
    return SELF_HOSTED_SUBJECT_COVERS.Sociology;
  }
  if (normalized.includes('design') && !normalized.includes('art')) {
    return SELF_HOSTED_SUBJECT_COVERS['Design & Technology'];
  }
  if (normalized.includes('art')) {
    return SELF_HOSTED_SUBJECT_COVERS['Art & Design'];
  }
  if (normalized.includes('shona') || normalized.includes('ndebele')) {
    return SELF_HOSTED_SUBJECT_COVERS.Shona;
  }
  return SELF_HOSTED_SUBJECT_COVERS.Mathematics;
}
