import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Farmer, Language } from '@aswenna/shared';

interface UserState {
  farmer: Farmer | null;
  isOnboarded: boolean;
  setFarmer: (farmer: Farmer) => void;
  updateLanguage: (lang: Language) => void;
  updateLocation: (districtId: number, gnDivisionId: number) => void;
  logout: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      farmer: null,
      isOnboarded: false,

      setFarmer: (farmer) => set({ farmer, isOnboarded: true }),

      updateLanguage: (lang) =>
        set((state) => ({
          farmer: state.farmer
            ? { ...state.farmer, preferred_language: lang }
            : null,
        })),

      updateLocation: (districtId, gnDivisionId) =>
        set((state) => ({
          farmer: state.farmer
            ? {
                ...state.farmer,
                district_id: districtId,
                gn_division_id: gnDivisionId,
              }
            : null,
        })),

      logout: () => set({ farmer: null, isOnboarded: false }),
    }),
    {
      name: 'aswenna-user',
    }
  )
);
