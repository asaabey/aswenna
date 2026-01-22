import type { District } from '@aswenna/shared';

export const districts: District[] = [
  {
    id: 1,
    code: 'POL',
    name_en: 'Polonnaruwa',
    name_si: 'පොළොන්නරුව',
    name_ta: 'பொலன்னறுவை',
    center: { lat: 7.9403, lng: 81.0188 },
  },
  {
    id: 2,
    code: 'ANU',
    name_en: 'Anuradhapura',
    name_si: 'අනුරාධපුරය',
    name_ta: 'அனுராதபுரம்',
    center: { lat: 8.3114, lng: 80.4037 },
  },
  {
    id: 3,
    code: 'AMP',
    name_en: 'Ampara',
    name_si: 'අම්පාර',
    name_ta: 'அம்பாறை',
    center: { lat: 7.2912, lng: 81.672 },
  },
];

export function getDistrictById(id: number): District | undefined {
  return districts.find((d) => d.id === id);
}

export function getDistrictName(district: District, lang: 'en' | 'si' | 'ta'): string {
  const key = `name_${lang}` as keyof District;
  return district[key] as string;
}
