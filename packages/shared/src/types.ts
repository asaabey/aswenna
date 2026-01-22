// Enums
export type GrowthStage = 'sowing' | 'tillering' | 'flowering' | 'harvesting';
export type CropCondition = 'good' | 'average' | 'poor';
export type WaterStatus = 'adequate' | 'dry' | 'flooded';
export type PestStatus = 'none' | 'minor' | 'severe';
export type Language = 'en' | 'si' | 'ta';
export type YieldPrediction = 'above_average' | 'average' | 'below_average';
export type AlertType = 'weather' | 'pest' | 'disease' | 'other';
export type AlertSeverity = 'info' | 'warning' | 'critical';

// Location
export interface LatLng {
  lat: number;
  lng: number;
}

// Geographic
export interface District {
  id: number;
  code: string;
  name_en: string;
  name_si: string;
  name_ta: string;
  center: LatLng;
}

export interface GNDivision {
  id: number;
  district_id: number;
  code: string;
  name_en: string;
  name_si: string;
  name_ta: string;
  center: LatLng;
}

// User
export interface Farmer {
  id: string;
  phone: string;
  district_id: number;
  gn_division_id: number;
  preferred_language: Language;
  reputation_score: number;
  created_at: string;
  last_active_at: string;
}

// Reports
export interface Report {
  id: string;
  farmer_id: string;
  gn_division_id: number;
  location?: LatLng;
  crop_type: string;
  growth_stage: GrowthStage;
  crop_condition: CropCondition;
  water_status: WaterStatus;
  pest_status: PestStatus;
  reported_at: string;
  is_synced: boolean;
}

export interface ReportInput {
  growth_stage: GrowthStage;
  crop_condition: CropCondition;
  water_status: WaterStatus;
  pest_status: PestStatus;
  location?: LatLng & { accuracy: number };
  gn_division_id?: number;
  client_timestamp: string;
}

// Forecasts
export interface Forecast {
  id: number;
  district_id: number;
  gn_division_id: number | null;
  forecast_date: string;
  crop_type: string;
  condition_score: number;
  yield_prediction: YieldPrediction;
  confidence: number;
  report_count: number;
  season: string;
}

// Alerts
export interface Alert {
  id: number;
  type: AlertType;
  severity: AlertSeverity;
  district_ids: number[];
  message_en: string;
  message_si: string;
  message_ta: string;
  created_at: string;
  expires_at: string;
  is_active: boolean;
}

// Area Summary
export interface AreaSummary {
  district: District;
  total_reports: number;
  condition_breakdown: {
    good: number;
    average: number;
    poor: number;
  };
  forecast: Forecast | null;
}
