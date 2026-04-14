import { NavLink } from 'react-router-dom';
import {
  Users2,
  Inbox,
  Briefcase,
  Settings,
  BarChart3,
  UserCog,
  Building2,
  ChevronRight,
  UsersRound,
  Share2,
  Upload,
  Archive,
  ArrowLeftRight,
  CheckSquare,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Logo } from '@/components/Logo';
import { useAuthStore } from '@/stores/auth.store';
import { useCompanyStore } from '@/stores/company.store';

interface NavItem {
  to: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface NavGroup {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  items: NavItem[];
}

const leadsGroup: NavGroup = {
  label: 'Leads',
  icon: Users2,
  items: [
    { to: '/leads/clientes', label: 'Cliente', icon: UsersRound },
    { to: '/leads/distribuicao', label: 'Distribuição', icon: Share2 },
    { to: '/leads/importacao', label: 'Importação de dados', icon: Upload },
  ],
};

const gerenciamentoGroup: NavGroup = {
  label: 'Gerenciamento',
  icon: Briefcase,
  items: [
    { to: '/gerenciamento/base-morta', label: 'Base morta', icon: Archive },
    { to: '/gerenciamento/transferir-lead', label: 'Transferir lead', icon: ArrowLeftRight },
    { to: '/gerenciamento/fechamento-massa', label: 'Fechamento em massa', icon: CheckSquare },
  ],
};

function SectionHeader({ children }: { children: React.ReactNode }) {
  return (
    <div className="px-3 pb-2 pt-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
      {children}
    </div>
  );
}

function Item({ to, label, icon: Icon, nested }: NavItem & { nested?: boolean }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
          'min-h-[44px]',
          nested && 'pl-9',
          isActive
            ? 'bg-primary text-primary-foreground'
            : 'text-muted-foreground hover:bg-accent hover:text-foreground',
        )
      }
    >
      <Icon className="h-4 w-4 shrink-0" aria-hidden />
      <span className="truncate">{label}</span>
    </NavLink>
  );
}

function Group({ group }: { group: NavGroup }) {
  const Icon = group.icon;
  return (
    <div className="space-y-0.5">
      <div className="flex items-center gap-3 rounded-md px-3 py-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        <Icon className="h-4 w-4 shrink-0" aria-hidden />
        <span>{group.label}</span>
        <ChevronRight className="ml-auto h-3 w-3" aria-hidden />
      </div>
      {group.items.map((it) => (
        <Item key={it.to} {...it} nested />
      ))}
    </div>
  );
}

export function Sidebar() {
  const user = useAuthStore((s) => s.user);
  const roleNaEmpresa = useCompanyStore((s) => s.activeRoleNaEmpresa);

  const isSuperAdmin = user?.roleGlobal === 'super_admin';
  const isAdmin = isSuperAdmin || user?.roleGlobal === 'admin' || roleNaEmpresa === 'admin';

  return (
    <aside className="fixed inset-y-0 left-0 z-30 flex w-64 flex-col border-r bg-card">
      <div className="flex h-14 items-center gap-2 border-b px-6">
        <Logo size="sm" />
        <div className="flex flex-col leading-tight">
          <span className="text-sm font-semibold">GDNexo</span>
          <span className="text-xs text-muted-foreground">Grupo Digital</span>
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-3" aria-label="Menu principal">
        <Group group={leadsGroup} />

        <Item to="/central-solicitacoes" label="Central de solicitações" icon={Inbox} />

        <Group group={gerenciamentoGroup} />

        <Item to="/configuracao" label="Configuração" icon={Settings} />
        <Item to="/relatorio" label="Relatório" icon={BarChart3} />

        {isAdmin && (
          <>
            <SectionHeader>Admin</SectionHeader>
            <Item to="/admin/usuarios" label="Usuários" icon={UserCog} />
          </>
        )}

        {isSuperAdmin && (
          <>
            <SectionHeader>Super Admin</SectionHeader>
            <Item to="/super-admin/empresas" label="Empresas" icon={Building2} />
          </>
        )}
      </nav>
    </aside>
  );
}
