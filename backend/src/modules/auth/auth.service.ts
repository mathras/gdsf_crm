import {
  Injectable,
  UnauthorizedException,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';
import { User } from '../users/entities/user.entity';
import { UserCompany } from '../user-companies/entities/user-company.entity';
import { RefreshToken } from './entities/refresh-token.entity';
import { JwtPayload } from '../../common/types/jwt-payload';

export interface LoginResult {
  accessToken: string;
  refreshToken: string;
  user: {
    id: string;
    nome: string;
    email: string;
    roleGlobal: string;
  };
  companies: Array<{
    id: string;
    nome: string;
    roleNaEmpresa: string;
  }>;
}

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User) private readonly users: Repository<User>,
    @InjectRepository(UserCompany) private readonly userCompanies: Repository<UserCompany>,
    @InjectRepository(RefreshToken) private readonly refreshTokens: Repository<RefreshToken>,
    private readonly jwt: JwtService,
  ) {}

  async login(email: string, senha: string): Promise<LoginResult> {
    const user = await this.users.findOne({ where: { email, ativo: true } });
    if (!user) throw new UnauthorizedException('Credenciais inválidas');

    const ok = await bcrypt.compare(senha, user.senhaHash);
    if (!ok) throw new UnauthorizedException('Credenciais inválidas');

    const links = await this.userCompanies.find({
      where: { userId: user.id, ativo: true },
      relations: { company: true },
    });

    const accessToken = await this.signAccessToken({
      sub: user.id,
      email: user.email,
      roleGlobal: user.roleGlobal,
    });
    const refreshToken = await this.issueRefreshToken(user.id);

    return {
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        nome: user.nome,
        email: user.email,
        roleGlobal: user.roleGlobal,
      },
      companies: links
        .filter((l) => l.company?.ativo)
        .map((l) => ({
          id: l.companyId,
          nome: l.company.nome,
          roleNaEmpresa: l.roleNaEmpresa,
        })),
    };
  }

  async switchCompany(userId: string, companyId: string): Promise<{ accessToken: string }> {
    const link = await this.userCompanies.findOne({
      where: { userId, companyId, ativo: true },
      relations: { company: true, user: true },
    });
    if (!link) throw new ForbiddenException('Usuário não tem acesso a esta empresa');
    if (!link.company?.ativo) throw new ForbiddenException('Empresa inativa');

    const accessToken = await this.signAccessToken({
      sub: link.userId,
      email: link.user.email,
      roleGlobal: link.user.roleGlobal,
      companyId: link.companyId,
      roleNaEmpresa: link.roleNaEmpresa,
    });
    return { accessToken };
  }

  async refresh(rawToken: string): Promise<{ accessToken: string; refreshToken: string }> {
    const hash = this.hashToken(rawToken);
    const stored = await this.refreshTokens.findOne({
      where: { tokenHash: hash, revokedAt: IsNull() },
      relations: { user: true },
    });
    if (!stored) throw new UnauthorizedException('Refresh token inválido');
    if (stored.expiresAt.getTime() < Date.now()) {
      throw new UnauthorizedException('Refresh token expirado');
    }
    if (!stored.user?.ativo) throw new UnauthorizedException('Usuário inativo');

    // rotação
    stored.revokedAt = new Date();
    await this.refreshTokens.save(stored);

    const accessToken = await this.signAccessToken({
      sub: stored.user.id,
      email: stored.user.email,
      roleGlobal: stored.user.roleGlobal,
    });
    const refreshToken = await this.issueRefreshToken(stored.user.id);
    return { accessToken, refreshToken };
  }

  async logout(userId: string): Promise<void> {
    await this.refreshTokens.update({ userId, revokedAt: IsNull() }, { revokedAt: new Date() });
  }

  async me(userId: string): Promise<Omit<LoginResult, 'accessToken' | 'refreshToken'>> {
    const user = await this.users.findOne({ where: { id: userId, ativo: true } });
    if (!user) throw new NotFoundException('Usuário não encontrado');
    const links = await this.userCompanies.find({
      where: { userId, ativo: true },
      relations: { company: true },
    });
    return {
      user: {
        id: user.id,
        nome: user.nome,
        email: user.email,
        roleGlobal: user.roleGlobal,
      },
      companies: links
        .filter((l) => l.company?.ativo)
        .map((l) => ({
          id: l.companyId,
          nome: l.company.nome,
          roleNaEmpresa: l.roleNaEmpresa,
        })),
    };
  }

  // ---------- helpers ----------

  private signAccessToken(payload: Omit<JwtPayload, 'iat' | 'exp'>): Promise<string> {
    return this.jwt.signAsync(payload, {
      secret: process.env.JWT_ACCESS_SECRET ?? 'change-me-access-secret',
      expiresIn: process.env.JWT_ACCESS_EXPIRES_IN ?? '15m',
    });
  }

  private async issueRefreshToken(userId: string): Promise<string> {
    const raw = crypto.randomBytes(48).toString('hex');
    const hash = this.hashToken(raw);
    const expiresAt = new Date();
    const days = this.parseDays(process.env.JWT_REFRESH_EXPIRES_IN ?? '7d');
    expiresAt.setDate(expiresAt.getDate() + days);
    await this.refreshTokens.save(
      this.refreshTokens.create({ userId, tokenHash: hash, expiresAt }),
    );
    return raw;
  }

  private hashToken(token: string): string {
    return crypto.createHash('sha256').update(token).digest('hex');
  }

  private parseDays(input: string): number {
    const m = /^(\d+)d$/.exec(input.trim());
    return m ? Number(m[1]) : 7;
  }
}
