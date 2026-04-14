import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { AxiosError } from 'axios';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { api } from '@/lib/api';
import { Logo } from '@/components/Logo';
import { useAuthStore, type AuthUser, type CompanyLink } from '@/stores/auth.store';
import { useCompanyStore } from '@/stores/company.store';

const schema = z.object({
  email: z.string().email('E-mail inválido'),
  senha: z.string().min(6, 'Mínimo 6 caracteres'),
});

type FormData = z.infer<typeof schema>;

interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: AuthUser;
  companies: CompanyLink[];
}

export default function LoginPage() {
  const navigate = useNavigate();
  const setSession = useAuthStore((s) => s.setSession);
  const setActive = useCompanyStore((s) => s.setActive);
  const setTokens = useAuthStore((s) => s.setTokens);

  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>();

  async function onSubmit(data: FormData) {
    setServerError(null);
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      setServerError(parsed.error.issues[0]?.message ?? 'Dados inválidos');
      return;
    }
    try {
      const res = await api.post<LoginResponse>('/auth/login', parsed.data);
      const { user, companies, accessToken, refreshToken } = res.data;
      setSession({ user, companies, accessToken, refreshToken });

      // Auto-seleciona primeira empresa
      if (companies.length > 0) {
        try {
          const switchRes = await api.post<{ accessToken: string }>(
            `/auth/switch-company/${companies[0].id}`,
          );
          setTokens(switchRes.data.accessToken, refreshToken);
          setActive(companies[0].id, companies[0].roleNaEmpresa);
        } catch {
          setActive(companies[0].id, companies[0].roleNaEmpresa);
        }
      }
      navigate('/leads/clientes', { replace: true });
    } catch (e) {
      const err = e as AxiosError<{ message?: string }>;
      setServerError(err.response?.data?.message ?? 'Falha no login');
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/30 px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <Logo size="md" className="mx-auto mb-3" />
          <CardTitle>GDNexo</CardTitle>
          <CardDescription>CRM do Grupo Digital — correspondente bancário</CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">E-mail</Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                autoFocus
                aria-invalid={!!errors.email}
                {...register('email', { required: true })}
              />
              {errors.email && (
                <p className="text-xs text-destructive">E-mail obrigatório</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="senha">Senha</Label>
              <Input
                id="senha"
                type="password"
                autoComplete="current-password"
                aria-invalid={!!errors.senha}
                {...register('senha', { required: true })}
              />
              {errors.senha && (
                <p className="text-xs text-destructive">Senha obrigatória</p>
              )}
            </div>
            {serverError && (
              <div
                role="alert"
                className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive"
              >
                {serverError}
              </div>
            )}
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? 'Entrando...' : 'Entrar'}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
