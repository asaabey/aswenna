import type { GNDivision } from '@aswenna/shared';

export const gnDivisions: GNDivision[] = [
  {
    id: 1,
    district_id: 1,
    code: 'POL-001',
    name_en: 'Welikanda',
    name_si: 'වැලිකන්ද',
    name_ta: 'வெலிகந்த',
    center: { lat: 7.9833, lng: 81.1 },
  },
  {
    id: 2,
    district_id: 1,
    code: 'POL-002',
    name_en: 'Dimbulagala',
    name_si: 'දිඹුලාගල',
    name_ta: 'திம்புலாகல',
    center: { lat: 7.8667, lng: 81.0833 },
  },
  {
    id: 3,
    district_id: 1,
    code: 'POL-003',
    name_en: 'Manampitiya',
    name_si: 'මනම්පිටිය',
    name_ta: 'மனம்பிட்டிய',
    center: { lat: 7.9167, lng: 81.1167 },
  },
  {
    id: 4,
    district_id: 1,
    code: 'POL-004',
    name_en: 'Sinhapura',
    name_si: 'සිංහපුර',
    name_ta: 'சிங்கபுர',
    center: { lat: 7.95, lng: 81.05 },
  },
  {
    id: 5,
    district_id: 1,
    code: 'POL-005',
    name_en: 'Medirigiriya',
    name_si: 'මැදිරිගිරිය',
    name_ta: 'மெதிரிகிரிய',
    center: { lat: 8.0167, lng: 80.9833 },
  },
  {
    id: 6,
    district_id: 2,
    code: 'ANU-001',
    name_en: 'Talawa',
    name_si: 'තලාව',
    name_ta: 'தலாவ',
    center: { lat: 8.25, lng: 80.3333 },
  },
  {
    id: 7,
    district_id: 2,
    code: 'ANU-002',
    name_en: 'Nochchiyagama',
    name_si: 'නොච්චියාගම',
    name_ta: 'நொச்சியாகம',
    center: { lat: 8.2833, lng: 80.2 },
  },
  {
    id: 8,
    district_id: 3,
    code: 'AMP-001',
    name_en: 'Damana',
    name_si: 'දමන',
    name_ta: 'தமனா',
    center: { lat: 7.3, lng: 81.5833 },
  },
  {
    id: 9,
    district_id: 3,
    code: 'AMP-002',
    name_en: 'Uhana',
    name_si: 'උහන',
    name_ta: 'உஹன',
    center: { lat: 7.3833, lng: 81.6167 },
  },
];

export function getGNDivisionsByDistrict(districtId: number): GNDivision[] {
  return gnDivisions.filter((gn) => gn.district_id === districtId);
}

export function getGNDivisionById(id: number): GNDivision | undefined {
  return gnDivisions.find((gn) => gn.id === id);
}

export function getGNDivisionName(gn: GNDivision, lang: 'en' | 'si' | 'ta'): string {
  const key = `name_${lang}` as keyof GNDivision;
  return gn[key] as string;
}
