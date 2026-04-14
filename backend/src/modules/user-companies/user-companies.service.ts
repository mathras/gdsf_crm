import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserCompany, CompanyRole } from './entities/user-company.entity';
import { LinkUserCompanyDto } from './dto/link-user-company.dto';

@Injectable()
export class UserCompaniesService {
  constructor(
    @InjectRepository(UserCompany) private readonly repo: Repository<UserCompany>,
  ) {}

  async link(dto: LinkUserCompanyDto) {
    const exists = await this.repo.findOne({
      where: { userId: dto.userId, companyId: dto.companyId },
    });
    if (exists) {
      exists.roleNaEmpresa = dto.roleNaEmpresa;
      exists.ativo = dto.ativo ?? true;
      return this.repo.save(exists);
    }
    return this.repo.save(this.repo.create(dto));
  }

  async updateRole(userId: string, companyId: string, role: CompanyRole) {
    const link = await this.repo.findOne({ where: { userId, companyId } });
    if (!link) throw new NotFoundException('Vínculo não encontrado');
    link.roleNaEmpresa = role;
    return this.repo.save(link);
  }

  async unlink(userId: string, companyId: string) {
    const link = await this.repo.findOne({ where: { userId, companyId } });
    if (!link) throw new NotFoundException('Vínculo não encontrado');
    link.ativo = false;
    return this.repo.save(link);
  }

  listByUser(userId: string) {
    return this.repo.find({ where: { userId }, relations: { company: true } });
  }

  listByCompany(companyId: string) {
    return this.repo.find({ where: { companyId }, relations: { user: true } });
  }

  async ensureAccess(userId: string, companyId: string): Promise<CompanyRole> {
    const link = await this.repo.findOne({ where: { userId, companyId, ativo: true } });
    if (!link) throw new ConflictException('Usuário sem acesso a esta empresa');
    return link.roleNaEmpresa;
  }
}
