import { createBrowserRouter, Navigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { ProtectedRoute } from '@/components/layout/ProtectedRoute';
import LoginPage from '@/features/auth/LoginPage';
import ClientesPage from '@/features/leads/ClientesPage';
import DistribuicaoPage from '@/features/leads/DistribuicaoPage';
import ImportacaoPage from '@/features/leads/ImportacaoPage';
import CentralPage from '@/features/central-solicitacoes/CentralPage';
import BaseMortaPage from '@/features/gerenciamento/BaseMortaPage';
import TransferirLeadPage from '@/features/gerenciamento/TransferirLeadPage';
import FechamentoMassaPage from '@/features/gerenciamento/FechamentoMassaPage';
import ConfiguracaoPage from '@/features/configuracao/ConfiguracaoPage';
import RelatorioPage from '@/features/relatorio/RelatorioPage';
import UsuariosPage from '@/features/usuarios/UsuariosPage';
import EmpresasPage from '@/features/empresas/EmpresasPage';

export const router = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppShell />,
        children: [
          { index: true, element: <Navigate to="/leads/clientes" replace /> },
          { path: 'leads/clientes', element: <ClientesPage /> },
          { path: 'leads/distribuicao', element: <DistribuicaoPage /> },
          { path: 'leads/importacao', element: <ImportacaoPage /> },
          { path: 'central-solicitacoes', element: <CentralPage /> },
          { path: 'gerenciamento/base-morta', element: <BaseMortaPage /> },
          { path: 'gerenciamento/transferir-lead', element: <TransferirLeadPage /> },
          { path: 'gerenciamento/fechamento-massa', element: <FechamentoMassaPage /> },
          { path: 'configuracao', element: <ConfiguracaoPage /> },
          { path: 'relatorio', element: <RelatorioPage /> },
          {
            element: <ProtectedRoute roles={['admin', 'super_admin']} />,
            children: [{ path: 'admin/usuarios', element: <UsuariosPage /> }],
          },
          {
            element: <ProtectedRoute roles={['super_admin']} />,
            children: [{ path: 'super-admin/empresas', element: <EmpresasPage /> }],
          },
          { path: '*', element: <Navigate to="/leads/clientes" replace /> },
        ],
      },
    ],
  },
]);
