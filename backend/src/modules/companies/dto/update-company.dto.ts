import { IsBoolean, IsOptional, IsString, Length, MaxLength } from 'class-validator';

export class UpdateCompanyDto {
  @IsOptional()
  @IsString()
  @MaxLength(160)
  nome?: string;

  @IsOptional()
  @IsString()
  @Length(11, 20)
  cnpj?: string;

  @IsOptional()
  @IsBoolean()
  ativo?: boolean;
}
