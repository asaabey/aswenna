import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Button, Card, Select } from '@/components/ui';
import { useUserStore } from '@/stores';
import { districts, getGNDivisionsByDistrict, getDistrictName, getGNDivisionName } from '@/data';
import { changeLanguage } from '@/i18n';
import type { Language, Farmer } from '@aswenna/shared';

type Step = 'welcome' | 'phone' | 'location' | 'done';

export function Onboarding() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const lang = i18n.language as Language;
  const { setFarmer } = useUserStore();

  const [step, setStep] = useState<Step>('welcome');
  const [phone, setPhone] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState(0);
  const [selectedGN, setSelectedGN] = useState(0);

  const gnDivisions = selectedDistrict ? getGNDivisionsByDistrict(selectedDistrict) : [];

  const handleComplete = () => {
    // Create a mock farmer
    const farmer: Farmer = {
      id: `farmer-${Date.now()}`,
      phone: `+94${phone}`,
      district_id: selectedDistrict,
      gn_division_id: selectedGN,
      preferred_language: lang,
      reputation_score: 100,
      created_at: new Date().toISOString(),
      last_active_at: new Date().toISOString(),
    };

    setFarmer(farmer);
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Welcome Step */}
      {step === 'welcome' && (
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
          <div className="mb-8">
            <span className="text-6xl block mb-4">🌾</span>
            <h1 className="text-3xl font-bold text-primary mb-2">
              {t('app.name')}
            </h1>
            <p className="text-gray-600">{t('onboarding.subtitle')}</p>
          </div>

          {/* Language Selector */}
          <div className="flex gap-2 mb-8">
            {(['en', 'si', 'ta'] as Language[]).map((code) => (
              <button
                key={code}
                onClick={() => changeLanguage(code)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  lang === code
                    ? 'bg-primary text-white'
                    : 'bg-white text-gray-700 border border-gray-200'
                }`}
              >
                {code === 'en' ? 'English' : code === 'si' ? 'සිංහල' : 'தமிழ்'}
              </button>
            ))}
          </div>

          <Button size="lg" fullWidth onClick={() => setStep('phone')} className="max-w-xs">
            {t('onboarding.get_started')}
          </Button>
        </div>
      )}

      {/* Phone Step */}
      {step === 'phone' && (
        <div className="flex-1 flex flex-col p-6">
          <button
            onClick={() => setStep('welcome')}
            className="text-gray-500 mb-4"
          >
            ← {t('report.back')}
          </button>

          <h1 className="text-xl font-semibold mb-6">{t('onboarding.phone.title')}</h1>

          <div className="flex gap-2 mb-6">
            <div className="px-4 py-3 bg-gray-100 rounded-xl text-gray-600">
              🇱🇰 +94
            </div>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 9))}
              placeholder={t('onboarding.phone.placeholder')}
              className="flex-1 px-4 py-3 border border-gray-300 rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="mt-auto">
            <Button
              size="lg"
              fullWidth
              disabled={phone.length < 9}
              onClick={() => setStep('location')}
            >
              {t('onboarding.phone.continue')}
            </Button>
          </div>
        </div>
      )}

      {/* Location Step */}
      {step === 'location' && (
        <div className="flex-1 flex flex-col p-6">
          <button
            onClick={() => setStep('phone')}
            className="text-gray-500 mb-4"
          >
            ← {t('report.back')}
          </button>

          <h1 className="text-xl font-semibold mb-6">{t('onboarding.location.title')}</h1>

          <div className="space-y-4 mb-6">
            <Select
              label={t('report.location.district')}
              placeholder={t('report.location.select_district')}
              value={selectedDistrict || ''}
              onChange={(e) => {
                setSelectedDistrict(Number(e.target.value));
                setSelectedGN(0);
              }}
              options={districts.map((d) => ({
                value: d.id,
                label: getDistrictName(d, lang),
              }))}
            />

            {selectedDistrict > 0 && (
              <Select
                label={t('report.location.gn_division')}
                placeholder={t('report.location.select_gn')}
                value={selectedGN || ''}
                onChange={(e) => setSelectedGN(Number(e.target.value))}
                options={gnDivisions.map((gn) => ({
                  value: gn.id,
                  label: getGNDivisionName(gn, lang),
                }))}
              />
            )}
          </div>

          <div className="mt-auto">
            <Button
              size="lg"
              fullWidth
              disabled={!selectedDistrict || !selectedGN}
              onClick={() => setStep('done')}
            >
              {t('onboarding.phone.continue')}
            </Button>
          </div>
        </div>
      )}

      {/* Done Step */}
      {step === 'done' && (
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
          <span className="text-6xl mb-4">✅</span>
          <h1 className="text-2xl font-bold mb-2">{t('onboarding.done.title')}</h1>
          <p className="text-gray-600 mb-8">{t('onboarding.done.subtitle')}</p>

          <Button size="lg" fullWidth onClick={handleComplete} className="max-w-xs">
            {t('onboarding.done.start')}
          </Button>
        </div>
      )}
    </div>
  );
}
