import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from './entities/user.entity';
import { UserCompany } from '../user-companies/entities/user-company.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private readonly users: Repository<User>,
    @InjectRepository(UserCompany) private readonly userCompanies: Repository<UserCompany>,
  ) {}

  private sanitize(u: User) {
    const { senhaHash, ...rest } = u;
    void senhaHash;
    return rest;
  }

  async create(dto: CreateUserDto) {
    const exists = await this.users.findOne({ where: { email: dto.email } });
    if (exists) throw new ConflictException('E-mail já cadastrado');

    const senhaHash = await bcrypt.hash(dto.senha, 10);
    const user = await this.users.save(
      this.users.create({
        nome: dto.nome,
        email: dto.email,
        senhaHash,
        roleGlobal: dto.roleGlobal,
        ativo: dto.ativo ?? true,
      }),
    );

    if (dto.companyId) {
      await this.userCompanies.save(
        this.userCompanies.create({
          userId: user.id,
          companyId: dto.companyId,
          roleNaEmpresa: dto.roleNaEmpresa ?? 'usuario',
        }),
      );
    }

    return this.sanitize(user);
  }

  async findAll(companyId?: string) {
    if (companyId) {
      const links = await this.userCompanies.find({
        where: { companyId, ativo: true },
        relations: { user: true },
      });
      return links
        .filter((l) => l.user)
        .map((l) => ({ ...this.sanitize(l.user), roleNaEmpresa: l.roleNaEmpresa }));
    }
    const all = await this.users.find();
    return all.map((u) => this.sanitize(u));
  }

  async findOne(id: string) {
    const user = await this.users.findOne({ where: { id } });
    if (!user) throw new NotFoundException('Usuário não encontrado');
    return this.sanitize(user);
  }

  async update(id: string, dto: UpdateUserDto) {
    const user = await this.users.findOne({ where: { id } });
    if (!user) throw new NotFoundException('Usuário não encontrado');

    if (dto.email && dto.email !== user.email) {
      const exists = await this.users.findOne({ where: { email: dto.email } });
      if (exists) throw new ConflictException('E-mail já cadastrado');
      user.email = dto.email;
    }
    if (dto.nome) user.nome = dto.nome;
    if (dto.roleGlobal) user.roleGlobal = dto.roleGlobal;
    if (typeof dto.ativo === 'boolean') user.ativo = dto.ativo;
    if (dto.senha) user.senhaHash = await bcrypt.hash(dto.senha, 10);

    await this.users.save(user);
    return this.sanitize(user);
  }

  async remove(id: string) {
    const user = await this.users.findOne({ where: { id } });
    if (!user) throw new NotFoundException('Usuário não encontrado');
    user.ativo = false;
    await this.users.save(user);
    return { id, ativo: false };
  }
}
