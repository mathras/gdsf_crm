import { Construction } from 'lucide-react';

interface Props {
  title: string;
  description?: string;
}

export function EmptyState({ title, description = 'Em desenvolvimento' }: Props) {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed bg-card py-20 text-center">
      <div className="mb-4 rounded-full bg-muted p-4">
        <Construction className="h-8 w-8 text-muted-foreground" aria-hidden />
      </div>
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="mt-1 max-w-md text-sm text-muted-foreground">{description}</p>
    </div>
  );
}

export function PageShell({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      <EmptyState title="Tela em construção" description="Esta funcionalidade ainda será implementada." />
    </div>
  );
}
