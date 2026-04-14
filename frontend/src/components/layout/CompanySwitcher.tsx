import { Building2, Check, ChevronsUpDown } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/stores/auth.store';
import { useCompanyStore } from '@/stores/company.store';
import { api } from '@/lib/api';

export function CompanySwitcher() {
  const companies = useAuthStore((s) => s.companies);
  const setTokens = useAuthStore((s) => s.setTokens);
  const { activeCompanyId, setActive } = useCompanyStore();

  const active = companies.find((c) => c.id === activeCompanyId) ?? null;

  async function handleSelect(id: string) {
    try {
      const res = await api.post(`/auth/switch-company/${id}`);
      const { accessToken } = res.data as { accessToken: string };
      // Preserva refresh token atual
      const refreshToken = useAuthStore.getState().refreshToken ?? '';
      setTokens(accessToken, refreshToken);
      const link = companies.find((c) => c.id === id);
      setActive(id, link?.roleNaEmpresa ?? null);
    } catch {
      // noop — token inválido será tratado pelo interceptor
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="h-9 gap-2">
          <Building2 className="h-4 w-4" aria-hidden />
          <span className="max-w-[160px] truncate text-left">
            {active?.nome ?? 'Selecionar empresa'}
          </span>
          <ChevronsUpDown className="h-4 w-4 opacity-60" aria-hidden />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-64">
        <DropdownMenuLabel>Empresas disponíveis</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {companies.length === 0 && (
          <div className="px-3 py-2 text-sm text-muted-foreground">
            Nenhuma empresa vinculada.
          </div>
        )}
        {companies.map((c) => (
          <DropdownMenuItem key={c.id} onSelect={() => handleSelect(c.id)}>
            <div className="flex flex-1 flex-col">
              <span className="truncate text-sm font-medium">{c.nome}</span>
              <span className="text-xs text-muted-foreground">
                Papel: {c.roleNaEmpresa}
              </span>
            </div>
            {c.id === activeCompanyId && <Check className="ml-2 h-4 w-4" aria-hidden />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
