import { useTranslation } from 'react-i18next';
import { Card } from '@/components/ui';
import { useUserStore, useReportStore } from '@/stores';
import { getDistrictById, getDistrictName, getForecastByDistrict } from '@/data';
import type { Language } from '@aswenna/shared';

export function MyArea() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language as Language;
  const { farmer } = useUserStore();
  const { reports } = useReportStore();

  const district = farmer ? getDistrictById(farmer.district_id) : null;
  const forecast = farmer ? getForecastByDistrict(farmer.district_id) : null;

  // Get reports for this district (simulated - in real app would filter by district)
  const districtReports = reports.filter((r) => {
    // For demo, show all reports as "district" reports
    return true;
  });

  // Calculate condition breakdown
  const conditionBreakdown = {
    good: districtReports.filter((r) => r.crop_condition === 'good').length,
    average: districtReports.filter((r) => r.crop_condition === 'average').length,
    poor: districtReports.filter((r) => r.crop_condition === 'poor').length,
  };
  const totalReports = districtReports.length || 1;
  const goodPercent = Math.round((conditionBreakdown.good / totalReports) * 100);
  const avgPercent = Math.round((conditionBreakdown.average / totalReports) * 100);
  const poorPercent = Math.round((conditionBreakdown.poor / totalReports) * 100);

  const yieldPredictionLabels = {
    above_average: t('area.above_average'),
    average: t('area.average'),
    below_average: t('area.below_average'),
  };

  const confidenceLabel = forecast
    ? forecast.confidence >= 0.8
      ? t('area.high')
      : forecast.confidence >= 0.6
      ? t('area.medium')
      : t('area.low')
    : '';

  const confidenceDots = forecast
    ? forecast.confidence >= 0.8
      ? '●●●●○'
      : forecast.confidence >= 0.6
      ? '●●●○○'
      : '●●○○○'
    : '○○○○○';

  return (
    <div className="p-4 space-y-4">
      {/* Header Info */}
      <Card>
        <h2 className="font-semibold text-lg">
          {district ? getDistrictName(district, lang) : t('area.title')}
        </h2>
        <p className="text-sm text-gray-500">{t('area.season')}</p>
      </Card>

      {/* Condition Breakdown */}
      <Card>
        <h3 className="font-medium text-gray-900 mb-4">{t('area.overall_condition')}</h3>

        <div className="flex gap-4 mb-4">
          <div className="flex-1 text-center">
            <div className="text-2xl font-bold text-condition-good">{goodPercent}%</div>
            <div className="text-xs text-gray-500">😊 {t('report.condition.good')}</div>
          </div>
          <div className="flex-1 text-center">
            <div className="text-2xl font-bold text-condition-average">{avgPercent}%</div>
            <div className="text-xs text-gray-500">😐 {t('report.condition.average')}</div>
          </div>
          <div className="flex-1 text-center">
            <div className="text-2xl font-bold text-condition-poor">{poorPercent}%</div>
            <div className="text-xs text-gray-500">😟 {t('report.condition.poor')}</div>
          </div>
        </div>

        <div className="w-full h-3 rounded-full bg-gray-200 overflow-hidden flex">
          <div
            className="bg-condition-good h-full"
            style={{ width: `${goodPercent}%` }}
          />
          <div
            className="bg-condition-average h-full"
            style={{ width: `${avgPercent}%` }}
          />
          <div
            className="bg-condition-poor h-full"
            style={{ width: `${poorPercent}%` }}
          />
        </div>

        <p className="text-sm text-gray-500 mt-2">
          {t('area.based_on', { count: forecast?.report_count || districtReports.length })}
        </p>
      </Card>

      {/* Forecast */}
      {forecast && (
        <Card>
          <h3 className="font-medium text-gray-900 mb-3">{t('area.forecast')}</h3>

          <div className="flex items-center gap-3 mb-4">
            <span className="text-3xl">
              {forecast.yield_prediction === 'above_average'
                ? '📈'
                : forecast.yield_prediction === 'below_average'
                ? '📉'
                : '➡️'}
            </span>
            <div>
              <p className="font-semibold text-lg">
                {yieldPredictionLabels[forecast.yield_prediction]}
              </p>
              <p className="text-sm text-gray-500">
                Expected yield for this season
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500">{t('area.confidence')}</span>
            <span className="font-medium">
              <span className="text-primary mr-2">{confidenceDots}</span>
              {confidenceLabel}
            </span>
          </div>
        </Card>
      )}
    </div>
  );
}
