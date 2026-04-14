import { IsBoolean, IsEmail, IsIn, IsOptional, IsString, MinLength } from 'class-validator';
import { GlobalRole } from '../entities/user.entity';

export class UpdateUserDto {
  @IsOptional()
  @IsString()
  nome?: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  @MinLength(6)
  senha?: string;

  @IsOptional()
  @IsIn(['super_admin', 'admin', 'usuario'])
  roleGlobal?: GlobalRole;

  @IsOptional()
  @IsBoolean()
  ativo?: boolean;
}
