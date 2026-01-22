import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Report, ReportInput, GrowthStage, CropCondition, WaterStatus, PestStatus } from '@aswenna/shared';

interface ReportDraft {
  growth_stage?: GrowthStage;
  crop_condition?: CropCondition;
  water_status?: WaterStatus;
  pest_status?: PestStatus;
  location?: { lat: number; lng: number; accuracy: number };
  gn_division_id?: number;
}

interface ReportState {
  // Submitted reports (synced)
  reports: Report[];

  // Pending reports (not yet synced)
  pendingReports: (ReportInput & { localId: string; createdAt: string })[];

  // Current draft being filled out
  draft: ReportDraft;

  // Actions
  setDraft: (draft: Partial<ReportDraft>) => void;
  clearDraft: () => void;
  submitReport: (farmerId: string, gnDivisionId: number) => string;
  addSyncedReport: (report: Report) => void;
  removePendingReport: (localId: string) => void;
  getReportsByFarmer: (farmerId: string) => Report[];
}

function generateId(): string {
  return `local-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export const useReportStore = create<ReportState>()(
  persist(
    (set, get) => ({
      reports: [],
      pendingReports: [],
      draft: {},

      setDraft: (updates) =>
        set((state) => ({
          draft: { ...state.draft, ...updates },
        })),

      clearDraft: () => set({ draft: {} }),

      submitReport: (farmerId, gnDivisionId) => {
        const state = get();
        const { draft } = state;

        if (
          !draft.growth_stage ||
          !draft.crop_condition ||
          !draft.water_status ||
          !draft.pest_status
        ) {
          throw new Error('Incomplete report');
        }

        const localId = generateId();
        const now = new Date().toISOString();

        const pendingReport = {
          localId,
          growth_stage: draft.growth_stage,
          crop_condition: draft.crop_condition,
          water_status: draft.water_status,
          pest_status: draft.pest_status,
          location: draft.location,
          gn_division_id: draft.gn_division_id || gnDivisionId,
          client_timestamp: now,
          createdAt: now,
        };

        // Also create a local report for display
        const localReport: Report = {
          id: localId,
          farmer_id: farmerId,
          gn_division_id: pendingReport.gn_division_id,
          location: draft.location
            ? { lat: draft.location.lat, lng: draft.location.lng }
            : undefined,
          crop_type: 'paddy',
          growth_stage: draft.growth_stage,
          crop_condition: draft.crop_condition,
          water_status: draft.water_status,
          pest_status: draft.pest_status,
          reported_at: now,
          is_synced: false,
        };

        set((state) => ({
          pendingReports: [...state.pendingReports, pendingReport],
          reports: [...state.reports, localReport],
          draft: {},
        }));

        return localId;
      },

      addSyncedReport: (report) =>
        set((state) => ({
          reports: [...state.reports.filter((r) => r.id !== report.id), report],
        })),

      removePendingReport: (localId) =>
        set((state) => ({
          pendingReports: state.pendingReports.filter((r) => r.localId !== localId),
          reports: state.reports.map((r) =>
            r.id === localId ? { ...r, is_synced: true } : r
          ),
        })),

      getReportsByFarmer: (farmerId) => {
        return get().reports.filter((r) => r.farmer_id === farmerId);
      },
    }),
    {
      name: 'aswenna-reports',
    }
  )
);
