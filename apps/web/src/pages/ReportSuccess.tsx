import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Button, Card } from '@/components/ui';
import { useUserStore, useReportStore } from '@/stores';

export function ReportSuccess() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { farmer } = useUserStore();
  const { reports, pendingReports } = useReportStore();

  const farmerReports = farmer
    ? reports.filter((r) => r.farmer_id === farmer.id)
    : [];

  // Count reports from last 7 days
  const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const recentReports = farmerReports.filter(
    (r) => new Date(r.reported_at).getTime() > weekAgo
  );

  // Calculate average condition
  const conditions = recentReports.map((r) => r.crop_condition);
  const conditionCounts = {
    good: conditions.filter((c) => c === 'good').length,
    average: conditions.filter((c) => c === 'average').length,
    poor: conditions.filter((c) => c === 'poor').length,
  };
  const mostCommon = Object.entries(conditionCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'good';

  const isOffline = pendingReports.length > 0;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <div className="text-center mb-6">
        <span className="text-6xl mb-4 block">✅</span>
        <h1 className="text-2xl font-bold text-gray-900">{t('report.success.title')}</h1>
      </div>

      {isOffline && (
        <Card className="mb-4 w-full max-w-sm border-2 border-dashed border-amber-400 bg-amber-50">
          <div className="flex items-center gap-2 text-amber-700">
            <span>📴</span>
            <span className="text-sm">{t('offline.saved')}</span>
          </div>
        </Card>
      )}

      <Card className="w-full max-w-sm mb-6">
        <h3 className="font-medium text-gray-700 mb-3">{t('report.success.area_summary')}</h3>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-gray-500">{t('report.success.reports_count', { count: recentReports.length })}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-500">{t('report.success.average_condition')}</span>
            <span
              className={`px-2 py-1 rounded-full text-sm font-medium ${
                mostCommon === 'good'
                  ? 'bg-green-100 text-green-800'
                  : mostCommon === 'average'
                  ? 'bg-yellow-100 text-yellow-800'
                  : 'bg-red-100 text-red-800'
              }`}
            >
              {t(`report.condition.${mostCommon}`)}
            </span>
          </div>
        </div>
      </Card>

      <Button size="lg" fullWidth onClick={() => navigate('/')} className="max-w-sm">
        {t('report.success.back_home')}
      </Button>
    </div>
  );
}
