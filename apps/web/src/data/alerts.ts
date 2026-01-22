import type { Alert } from '@aswenna/shared';

export const alerts: Alert[] = [
  {
    id: 1,
    type: 'weather',
    severity: 'warning',
    district_ids: [1, 2],
    message_en: 'Heavy rainfall expected this weekend. Prepare field drainage.',
    message_si: 'මෙම සති අන්තයේ අධික වර්ෂාපතනයක් අපේක්ෂා කෙරේ. කෙත් බැම්ම සූදානම් කරන්න.',
    message_ta: 'இந்த வார இறுதியில் கனமழை எதிர்பார்க்கப்படுகிறது. வடிகால் தயார் செய்யவும்.',
    created_at: '2025-12-14T08:00:00Z',
    expires_at: '2025-12-17T23:59:59Z',
    is_active: true,
  },
  {
    id: 2,
    type: 'pest',
    severity: 'warning',
    district_ids: [2],
    message_en: 'Brown planthopper spotted in Anuradhapura district. Monitor your fields closely.',
    message_si:
      'අනුරාධපුර දිස්ත්‍රික්කයේ දුඹුරු පැල කූඩියා දක්නට ලැබේ. ඔබගේ කෙත් හොඳින් නිරීක්ෂණය කරන්න.',
    message_ta:
      'அனுராதபுர மாவட்டத்தில் பழுப்பு தாவர துள்ளி கண்டறியப்பட்டது. உங்கள் வயல்களை கவனமாக கண்காணிக்கவும்.',
    created_at: '2025-12-10T10:00:00Z',
    expires_at: '2025-12-20T23:59:59Z',
    is_active: true,
  },
];

export function getAlertsByDistrict(districtId: number): Alert[] {
  return alerts.filter((a) => a.is_active && a.district_ids.includes(districtId));
}

export function getAlertMessage(alert: Alert, lang: 'en' | 'si' | 'ta'): string {
  const key = `message_${lang}` as keyof Alert;
  return alert[key] as string;
}
