import { useTranslation } from 'react-i18next';
import { useUserStore } from '@/stores/userStore';
import { getDistrictById, getDistrictName } from '@/data';
import { changeLanguage } from '@/i18n';
import type { Language } from '@aswenna/shared';

export function Header() {
  const { t, i18n } = useTranslation();
  const { farmer } = useUserStore();
  const currentLang = i18n.language as Language;

  const district = farmer ? getDistrictById(farmer.district_id) : null;

  const handleLanguageChange = () => {
    const langs: Language[] = ['en', 'si', 'ta'];
    const currentIndex = langs.indexOf(currentLang);
    const nextLang = langs[(currentIndex + 1) % langs.length];
    changeLanguage(nextLang);
  };

  const langDisplay = {
    en: 'EN',
    si: 'සිං',
    ta: 'த',
  };

  return (
    <header className="bg-white border-b border-gray-200 px-4 py-3">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold text-primary">
            {t('app.name')}
          </h1>
          {district && (
            <p className="text-sm text-gray-500">
              {getDistrictName(district, currentLang)}
            </p>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleLanguageChange}
            className="px-3 py-1.5 text-sm font-medium bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
          >
            {langDisplay[currentLang]}
          </button>
        </div>
      </div>
    </header>
  );
}
