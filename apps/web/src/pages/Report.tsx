import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Button, Card, Select } from '@/components/ui';
import { OptionButton, StepIndicator } from '@/components/report';
import { useUserStore, useReportStore } from '@/stores';
import { districts, getGNDivisionsByDistrict, getDistrictName, getGNDivisionName } from '@/data';
import type { GrowthStage, CropCondition, WaterStatus, PestStatus, Language } from '@aswenna/shared';

const TOTAL_STEPS = 5;

export function Report() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const lang = i18n.language as Language;

  const { farmer } = useUserStore();
  const { draft, setDraft, clearDraft, submitReport } = useReportStore();

  const [step, setStep] = useState(1);
  const [gpsStatus, setGpsStatus] = useState<'idle' | 'detecting' | 'success' | 'failed'>('idle');
  const [selectedDistrict, setSelectedDistrict] = useState<number>(farmer?.district_id || 0);
  const [selectedGN, setSelectedGN] = useState<number>(farmer?.gn_division_id || 0);

  const gnDivisions = selectedDistrict ? getGNDivisionsByDistrict(selectedDistrict) : [];

  const handleBack = () => {
    if (step === 1) {
      clearDraft();
      navigate('/');
    } else {
      setStep(step - 1);
    }
  };

  const handleNext = () => {
    if (step < TOTAL_STEPS) {
      setStep(step + 1);
    }
  };

  const handleGPS = () => {
    setGpsStatus('detecting');
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setDraft({
            location: {
              lat: position.coords.latitude,
              lng: position.coords.longitude,
              accuracy: position.coords.accuracy,
            },
          });
          setGpsStatus('success');
        },
        () => {
          setGpsStatus('failed');
        },
        { enableHighAccuracy: true, timeout: 10000 }
      );
    } else {
      setGpsStatus('failed');
    }
  };

  const handleSubmit = () => {
    if (!farmer) return;

    const gnId = selectedGN || farmer.gn_division_id;
    setDraft({ gn_division_id: gnId });

    try {
      submitReport(farmer.id, gnId);
      navigate('/report/success');
    } catch (e) {
      console.error('Failed to submit report', e);
    }
  };

  const canSubmit =
    draft.growth_stage &&
    draft.crop_condition &&
    draft.water_status &&
    draft.pest_status &&
    (gpsStatus === 'success' || selectedGN > 0);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b px-4 py-3">
        <div className="flex items-center justify-between">
          <button onClick={handleBack} className="text-gray-600 p-2 -ml-2">
            ← {t('report.back')}
          </button>
          <h1 className="font-semibold">{t('report.title')}</h1>
          <div className="w-16" />
        </div>
        <StepIndicator current={step} total={TOTAL_STEPS} />
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Step 1: Growth Stage */}
        {step === 1 && (
          <div className="space-y-3">
            <h2 className="text-lg font-medium mb-4">{t('report.growth_stage.question')}</h2>
            {(['sowing', 'tillering', 'flowering', 'harvesting'] as GrowthStage[]).map((stage) => (
              <OptionButton
                key={stage}
                icon={stage === 'sowing' ? '🌱' : stage === 'tillering' ? '🌿' : stage === 'flowering' ? '🌸' : '🌾'}
                label={t(`report.growth_stage.${stage}`)}
                selected={draft.growth_stage === stage}
                onClick={() => {
                  setDraft({ growth_stage: stage });
                  handleNext();
                }}
              />
            ))}
          </div>
        )}

        {/* Step 2: Condition */}
        {step === 2 && (
          <div className="space-y-3">
            <h2 className="text-lg font-medium mb-4">{t('report.condition.question')}</h2>
            {(['good', 'average', 'poor'] as CropCondition[]).map((condition) => (
              <OptionButton
                key={condition}
                icon={condition === 'good' ? '😊' : condition === 'average' ? '😐' : '😟'}
                label={t(`report.condition.${condition}`)}
                selected={draft.crop_condition === condition}
                color={condition === 'good' ? 'green' : condition === 'average' ? 'yellow' : 'red'}
                onClick={() => {
                  setDraft({ crop_condition: condition });
                  handleNext();
                }}
              />
            ))}
          </div>
        )}

        {/* Step 3: Water */}
        {step === 3 && (
          <div className="space-y-3">
            <h2 className="text-lg font-medium mb-4">{t('report.water.question')}</h2>
            {(['adequate', 'dry', 'flooded'] as WaterStatus[]).map((status) => (
              <OptionButton
                key={status}
                icon={status === 'adequate' ? '💧' : status === 'dry' ? '🏜️' : '🌊'}
                label={t(`report.water.${status}`)}
                selected={draft.water_status === status}
                onClick={() => {
                  setDraft({ water_status: status });
                  handleNext();
                }}
              />
            ))}
          </div>
        )}

        {/* Step 4: Pest */}
        {step === 4 && (
          <div className="space-y-3">
            <h2 className="text-lg font-medium mb-4">{t('report.pest.question')}</h2>
            {(['none', 'minor', 'severe'] as PestStatus[]).map((status) => (
              <OptionButton
                key={status}
                icon={status === 'none' ? '✅' : status === 'minor' ? '⚠️' : '🚨'}
                label={t(`report.pest.${status}`)}
                selected={draft.pest_status === status}
                onClick={() => {
                  setDraft({ pest_status: status });
                  handleNext();
                }}
              />
            ))}
          </div>
        )}

        {/* Step 5: Location */}
        {step === 5 && (
          <div className="space-y-4">
            <h2 className="text-lg font-medium">{t('report.location.question')}</h2>

            {/* GPS Button */}
            <Card
              className={`cursor-pointer transition-colors ${
                gpsStatus === 'success' ? 'border-2 border-primary' : ''
              }`}
              onClick={handleGPS}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">📍</span>
                <div className="flex-1">
                  {gpsStatus === 'idle' && <p>{t('report.location.use_gps')}</p>}
                  {gpsStatus === 'detecting' && <p>{t('report.location.detecting')}</p>}
                  {gpsStatus === 'success' && (
                    <>
                      <p className="font-medium text-primary">{t('report.location.detected')}</p>
                      {draft.location && (
                        <p className="text-sm text-gray-500">
                          {t('report.location.accuracy', { meters: Math.round(draft.location.accuracy) })}
                        </p>
                      )}
                    </>
                  )}
                  {gpsStatus === 'failed' && (
                    <p className="text-amber-600">{t('report.location.failed')}</p>
                  )}
                </div>
                {gpsStatus === 'success' && <span className="text-primary text-xl">✓</span>}
              </div>
            </Card>

            {/* Manual Selection */}
            <div className="space-y-3">
              <p className="text-sm text-gray-500">{t('report.location.select_manually')}</p>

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

            {/* Submit Button */}
            <Button
              size="lg"
              fullWidth
              disabled={!canSubmit}
              onClick={handleSubmit}
              className="mt-6"
            >
              {t('report.location.submit')}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
