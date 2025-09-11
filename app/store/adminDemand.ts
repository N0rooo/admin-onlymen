import type { TCreatorDemand } from '@/app/types/dbTypes';
import { toast } from 'sonner';
import { create } from 'zustand';
import { getCreatorDemands } from '../(app)/admin/admin-actions';

type AdminDemands = {
  fetchDemands: () => Promise<void>;
  demands: TCreatorDemand[];
  isLoading: boolean;
  setIsLoading: (value: boolean) => void;
};

export const useAdminDemand = create<AdminDemands>((set, get) => ({
  isLoading: false,
  setIsLoading: (value) => set({ isLoading: value }),
  demands: [],
  fetchDemands: async () => {
    set({ isLoading: true });
    const { data, error } = await getCreatorDemands();
    if (error) {
      toast.error('Une erreur est survenue');
    }
    set({ isLoading: false, demands: data || [] });
  },
}));
