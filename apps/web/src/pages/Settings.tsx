import { useTranslation } from 'react-i18next';
import { Card } from '@/components/ui';
import { useUserStore, useReportStore } from '@/stores';
import { getDistrictById, getDistrictName, getGNDivisionById, getGNDivisionName } from '@/data';
import { changeLanguage } from '@/i18n';
import type { Language } from '@aswenna/shared';

export function Settings() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language as Language;
  const { farmer, logout } = useUserStore();
  const { pendingReports } = useReportStore();

  const district = farmer ? getDistrictById(farmer.district_id) : null;
  const gnDivision = farmer ? getGNDivisionById(farmer.gn_division_id) : null;

  const languages: { code: Language; label: string }[] = [
    { code: 'en', label: 'English' },
    { code: 'si', label: 'සිංහල' },
    { code: 'ta', label: 'தமிழ்' },
  ];

  return (
    <div className="p-4 space-y-4">
      <h1 className="text-xl font-semibold">{t('settings.title')}</h1>

      {/* Language */}
      <Card>
        <h3 className="font-medium text-gray-700 mb-3">{t('settings.language')}</h3>
        <div className="flex gap-2">
          {languages.map((language) => (
            <button
              key={language.code}
              onClick={() => changeLanguage(language.code)}
              className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                lang === language.code
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {language.label}
            </button>
          ))}
        </div>
      </Card>

      {/* Location */}
      <Card>
        <div className="flex items-center justify-between">
          <h3 className="font-medium text-gray-700">{t('settings.my_location')}</h3>
          <button className="text-primary text-sm font-medium">
            {t('settings.change')}
          </button>
        </div>
        {district && gnDivision && (
          <div className="mt-2 text-sm text-gray-600">
            <p>{getDistrictName(district, lang)}</p>
            <p className="text-gray-500">{getGNDivisionName(gnDivision, lang)}</p>
          </div>
        )}
      </Card>

      {/* Offline Data */}
      <Card>
        <h3 className="font-medium text-gray-700 mb-3">{t('settings.offline_data')}</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-500">{t('settings.pending_reports')}</span>
            <span className="font-medium">{pendingReports.length}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">{t('settings.last_sync')}</span>
            <span className="font-medium">Just now</span>
          </div>
        </div>
        <div className="flex gap-2 mt-4">
          <button className="flex-1 py-2 px-3 bg-primary text-white rounded-lg text-sm font-medium">
            {t('settings.sync_now')}
          </button>
          <button className="flex-1 py-2 px-3 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium">
            {t('settings.clear_cache')}
          </button>
        </div>
      </Card>

      {/* Links */}
      <Card padding="none">
        <div className="divide-y divide-gray-100">
          {[
            { icon: '📖', label: t('settings.help') },
            { icon: '📞', label: t('settings.contact') },
            { icon: '📜', label: t('settings.privacy') },
            { icon: 'ℹ️', label: t('settings.about') },
          ].map((item) => (
            <button
              key={item.label}
              className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-gray-50 transition-colors"
            >
              <span>{item.icon}</span>
              <span className="text-gray-700">{item.label}</span>
            </button>
          ))}
        </div>
      </Card>

      {/* Sign Out */}
      <button
        onClick={logout}
        className="w-full py-3 text-red-600 font-medium text-center"
      >
        🚪 {t('settings.sign_out')}
      </button>

      {/* Version */}
      <p className="text-center text-xs text-gray-400">
        {t('settings.version')} 0.1.0
      </p>
    </div>
  );
}
