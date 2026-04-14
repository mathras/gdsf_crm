import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Company } from './entities/company.entity';
import { CreateCompanyDto } from './dto/create-company.dto';
import { UpdateCompanyDto } from './dto/update-company.dto';

@Injectable()
export class CompaniesService {
  constructor(@InjectRepository(Company) private readonly companies: Repository<Company>) {}

  create(dto: CreateCompanyDto) {
    return this.companies.save(this.companies.create(dto));
  }

  findAll() {
    return this.companies.find({ order: { nome: 'ASC' } });
  }

  async findOne(id: string) {
    const c = await this.companies.findOne({ where: { id } });
    if (!c) throw new NotFoundException('Empresa não encontrada');
    return c;
  }

  async update(id: string, dto: UpdateCompanyDto) {
    const c = await this.findOne(id);
    Object.assign(c, dto);
    return this.companies.save(c);
  }

  async remove(id: string) {
    const c = await this.findOne(id);
    c.ativo = false;
    return this.companies.save(c);
  }
}
