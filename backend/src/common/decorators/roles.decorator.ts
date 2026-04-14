import { SetMetadata } from '@nestjs/common';
import { GlobalRole } from '../../modules/users/entities/user.entity';
import { CompanyRole } from '../../modules/user-companies/entities/user-company.entity';

export const ROLES_KEY = 'roles';
export const COMPANY_ROLES_KEY = 'companyRoles';

/** Exige roles globais (super_admin, admin, usuario). */
export const Roles = (...roles: GlobalRole[]) => SetMetadata(ROLES_KEY, roles);

/** Exige roles dentro da empresa ativa (admin, usuario). */
export const CompanyRoles = (...roles: CompanyRole[]) =>
  SetMetadata(COMPANY_ROLES_KEY, roles);
