import { toast } from 'sonner';
import { create } from 'zustand';
import { getReports } from '../admin/admin-actions';
import { TReport } from '../types/dbTypes';

type AdminReports = {
  fetchReports: () => Promise<void>;
  reports: TReport[];
  isLoading: boolean;
  setIsLoading: (value: boolean) => void;
};

export const useAdminReports = create<AdminReports>((set, get) => ({
  isLoading: false,
  setIsLoading: (value) => set({ isLoading: value }),
  reports: [],
  fetchReports: async () => {
    set({ isLoading: true });
    const { data, error } = await getReports();
    if (error) {
      toast.error('Une erreur est survenue');
    }
    set({ isLoading: false, reports: data || [] });
  },
}));
