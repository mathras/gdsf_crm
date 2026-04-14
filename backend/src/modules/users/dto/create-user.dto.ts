import { IsBoolean, IsEmail, IsIn, IsOptional, IsString, IsUUID, MinLength } from 'class-validator';
import { GlobalRole } from '../entities/user.entity';
import { CompanyRole } from '../../user-companies/entities/user-company.entity';

export class CreateUserDto {
  @IsString()
  nome!: string;

  @IsEmail()
  email!: string;

  @IsString()
  @MinLength(6)
  senha!: string;

  @IsIn(['super_admin', 'admin', 'usuario'])
  roleGlobal!: GlobalRole;

  @IsOptional()
  @IsBoolean()
  ativo?: boolean;

  /** Vincular imediatamente a uma empresa com um papel. */
  @IsOptional()
  @IsUUID()
  companyId?: string;

  @IsOptional()
  @IsIn(['admin', 'usuario'])
  roleNaEmpresa?: CompanyRole;
}
