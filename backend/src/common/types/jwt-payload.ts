import { GlobalRole } from '../../modules/users/entities/user.entity';
import { CompanyRole } from '../../modules/user-companies/entities/user-company.entity';

export interface JwtPayload {
  sub: string;            // user id
  email: string;
  roleGlobal: GlobalRole;
  companyId?: string;     // empresa ativa (após switch)
  roleNaEmpresa?: CompanyRole;
  iat?: number;
  exp?: number;
}

export interface AuthenticatedRequest extends Express.Request {
  user: JwtPayload;
}
