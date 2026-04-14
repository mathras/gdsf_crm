import { IsBoolean, IsOptional, IsString, Length, MaxLength } from 'class-validator';

export class CreateCompanyDto {
  @IsString()
  @MaxLength(160)
  nome!: string;

  @IsOptional()
  @IsString()
  @Length(11, 20)
  cnpj?: string;

  @IsOptional()
  @IsBoolean()
  ativo?: boolean;
}
