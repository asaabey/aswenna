import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Card, Button } from '@/components/ui';
import { useUserStore, useReportStore } from '@/stores';
import { getAlertsByDistrict, getAlertMessage } from '@/data';
import type { Language } from '@aswenna/shared';

export function Home() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { farmer } = useUserStore();
  const { reports } = useReportStore();
  const lang = i18n.language as Language;

  const farmerReports = farmer
    ? reports.filter((r) => r.farmer_id === farmer.id)
    : [];

  const alerts = farmer ? getAlertsByDistrict(farmer.district_id) : [];

  const lastReport = farmerReports.length > 0
    ? farmerReports.sort(
        (a, b) => new Date(b.reported_at).getTime() - new Date(a.reported_at).getTime()
      )[0]
    : null;

  const daysSinceLastReport = lastReport
    ? Math.floor(
        (Date.now() - new Date(lastReport.reported_at).getTime()) / (1000 * 60 * 60 * 24)
      )
    : null;

  return (
    <div className="p-4 space-y-4">
      {/* Welcome Card */}
      <Card>
        <div className="flex items-center gap-3">
          <span className="text-3xl">👋</span>
          <div>
            <h2 className="font-semibold text-lg">{t('home.welcome')}</h2>
          </div>
        </div>
      </Card>

      {/* Reports Summary */}
      <Card>
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-medium text-gray-900 flex items-center gap-2">
              <span>🌾</span>
              {t('home.your_reports')}
            </h3>
            <p className="text-2xl font-bold mt-1">{farmerReports.length}</p>
            <p className="text-sm text-gray-500">{t('home.this_season')}</p>
          </div>
          {daysSinceLastReport !== null && (
            <div className="text-right text-sm text-gray-500">
              <p>{t('home.last_report')}</p>
              <p className="font-medium">
                {t('home.days_ago', { count: daysSinceLastReport })}
              </p>
            </div>
          )}
        </div>
      </Card>

      {/* Alerts */}
      {alerts.length > 0 && (
        <Card>
          <h3 className="font-medium text-gray-900 flex items-center gap-2 mb-3">
            <span>⚠️</span>
            {t('home.alerts')} ({alerts.length})
          </h3>
          <div className="space-y-2">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className={`p-3 rounded-xl text-sm ${
                  alert.severity === 'critical'
                    ? 'bg-red-50 text-red-800'
                    : alert.severity === 'warning'
                    ? 'bg-amber-50 text-amber-800'
                    : 'bg-blue-50 text-blue-800'
                }`}
              >
                <span className="mr-2">
                  {alert.type === 'weather' ? '🌧️' : alert.type === 'pest' ? '🐛' : '⚠️'}
                </span>
                {getAlertMessage(alert, lang)}
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Empty State */}
      {farmerReports.length === 0 && (
        <Card className="text-center py-8">
          <span className="text-5xl mb-4 block">🌱</span>
          <p className="text-gray-600 mb-2">{t('home.no_reports')}</p>
          <p className="text-sm text-gray-500">{t('home.first_report_cta')}</p>
        </Card>
      )}

      {/* New Report Button */}
      <Button
        size="lg"
        fullWidth
        onClick={() => navigate('/report')}
        className="mt-4"
      >
        ➕ {t('home.new_report')}
      </Button>
    </div>
  );
}
