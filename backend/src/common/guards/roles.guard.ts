import { CanActivate, ExecutionContext, Injectable, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY, COMPANY_ROLES_KEY } from '../decorators/roles.decorator';
import { GlobalRole } from '../../modules/users/entities/user.entity';
import { CompanyRole } from '../../modules/user-companies/entities/user-company.entity';
import { JwtPayload } from '../types/jwt-payload';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const required = this.reflector.getAllAndOverride<GlobalRole[] | undefined>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    const requiredCompany = this.reflector.getAllAndOverride<CompanyRole[] | undefined>(
      COMPANY_ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (!required?.length && !requiredCompany?.length) return true;

    const user = context.switchToHttp().getRequest().user as JwtPayload | undefined;
    if (!user) throw new ForbiddenException('Usuário não autenticado');

    // super_admin bypassa qualquer role check
    if (user.roleGlobal === 'super_admin') return true;

    if (required?.length && !required.includes(user.roleGlobal)) {
      throw new ForbiddenException('Permissão global insuficiente');
    }

    if (requiredCompany?.length) {
      if (!user.roleNaEmpresa) {
        throw new ForbiddenException('Selecione uma empresa ativa');
      }
      if (!requiredCompany.includes(user.roleNaEmpresa)) {
        throw new ForbiddenException('Permissão insuficiente na empresa');
      }
    }

    return true;
  }
}
