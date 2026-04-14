import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type GlobalRole = 'super_admin' | 'admin' | 'usuario';
export type CompanyRole = 'admin' | 'usuario';

export interface AuthUser {
  id: string;
  nome: string;
  email: string;
  roleGlobal: GlobalRole;
}

export interface CompanyLink {
  id: string;
  nome: string;
  roleNaEmpresa: CompanyRole;
}

interface AuthState {
  user: AuthUser | null;
  companies: CompanyLink[];
  accessToken: string | null;
  refreshToken: string | null;
  setSession: (p: {
    user: AuthUser;
    companies: CompanyLink[];
    accessToken: string;
    refreshToken: string;
  }) => void;
  setTokens: (access: string, refresh: string) => void;
  setCompanies: (c: CompanyLink[]) => void;
  clear: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      companies: [],
      accessToken: null,
      refreshToken: null,
      setSession: ({ user, companies, accessToken, refreshToken }) =>
        set({ user, companies, accessToken, refreshToken }),
      setTokens: (accessToken, refreshToken) => set({ accessToken, refreshToken }),
      setCompanies: (companies) => set({ companies }),
      clear: () =>
        set({ user: null, companies: [], accessToken: null, refreshToken: null }),
    }),
    { name: 'gdnexo-auth' },
  ),
);
