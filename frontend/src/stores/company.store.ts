import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CompanyRole } from './auth.store';

interface CompanyState {
  activeCompanyId: string | null;
  activeRoleNaEmpresa: CompanyRole | null;
  setActive: (companyId: string | null, role: CompanyRole | null) => void;
  clear: () => void;
}

export const useCompanyStore = create<CompanyState>()(
  persist(
    (set) => ({
      activeCompanyId: null,
      activeRoleNaEmpresa: null,
      setActive: (activeCompanyId, activeRoleNaEmpresa) =>
        set({ activeCompanyId, activeRoleNaEmpresa }),
      clear: () => set({ activeCompanyId: null, activeRoleNaEmpresa: null }),
    }),
    { name: 'gdnexo-company' },
  ),
);
