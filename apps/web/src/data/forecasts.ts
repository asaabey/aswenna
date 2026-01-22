import type { Forecast } from '@aswenna/shared';

export const forecasts: Forecast[] = [
  {
    id: 1,
    district_id: 1,
    gn_division_id: null,
    forecast_date: '2025-12-15',
    crop_type: 'paddy',
    condition_score: 0.72,
    yield_prediction: 'above_average',
    confidence: 0.85,
    report_count: 234,
    season: 'maha_2025_26',
  },
  {
    id: 2,
    district_id: 2,
    gn_division_id: null,
    forecast_date: '2025-12-15',
    crop_type: 'paddy',
    condition_score: 0.65,
    yield_prediction: 'average',
    confidence: 0.78,
    report_count: 189,
    season: 'maha_2025_26',
  },
  {
    id: 3,
    district_id: 3,
    gn_division_id: null,
    forecast_date: '2025-12-15',
    crop_type: 'paddy',
    condition_score: 0.58,
    yield_prediction: 'below_average',
    confidence: 0.72,
    report_count: 145,
    season: 'maha_2025_26',
  },
];

export function getForecastByDistrict(districtId: number): Forecast | undefined {
  return forecasts.find((f) => f.district_id === districtId);
}
