import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { CompanySwitcher } from './CompanySwitcher';
import { UserMenu } from './UserMenu';

export function AppShell() {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div className="pl-64">
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between gap-4 border-b bg-background/80 px-6 backdrop-blur">
          <CompanySwitcher />
          <UserMenu />
        </header>
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
