import { IsBoolean, IsIn, IsOptional, IsUUID } from 'class-validator';
import { CompanyRole } from '../entities/user-company.entity';

export class LinkUserCompanyDto {
  @IsUUID()
  userId!: string;

  @IsUUID()
  companyId!: string;

  @IsIn(['admin', 'usuario'])
  roleNaEmpresa!: CompanyRole;

  @IsOptional()
  @IsBoolean()
  ativo?: boolean;
}
