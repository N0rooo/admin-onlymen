import { TProfile } from '../types/dbTypes';
import { toast } from 'sonner';
import { create } from 'zustand';
import { getUsersBanned } from '../functions/getUserProfileId';

type AdminReports = {
  fetchUsersBanned: () => Promise<void>;
  bannedUsers: TProfile[];
  isLoading: boolean;
  setIsLoading: (value: boolean) => void;
};

export const useAdminUsersBaned = create<AdminReports>((set, get) => ({
  isLoading: false,
  setIsLoading: (value) => set({ isLoading: value }),
  bannedUsers: [],
  fetchUsersBanned: async () => {
    set({ isLoading: true });
    const { data, error } = await getUsersBanned();
    if (error) {
      toast.error('Une erreur est survenue');
    }
    set({ isLoading: false, bannedUsers: data || [] });
  },
}));
