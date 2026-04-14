import 'reflect-metadata';
import * as bcrypt from 'bcrypt';
import { AppDataSource } from '../data-source';
import { User } from '../../modules/users/entities/user.entity';
import { Company } from '../../modules/companies/entities/company.entity';
import { UserCompany } from '../../modules/user-companies/entities/user-company.entity';

async function main() {
  await AppDataSource.initialize();

  const users = AppDataSource.getRepository(User);
  const companies = AppDataSource.getRepository(Company);
  const links = AppDataSource.getRepository(UserCompany);

  const email = process.env.SEED_SUPER_ADMIN_EMAIL ?? 'admin@gdnexo.local';
  const senha = process.env.SEED_SUPER_ADMIN_PASSWORD ?? 'admin123';
  const nome = process.env.SEED_SUPER_ADMIN_NAME ?? 'Super Admin';

  let admin = await users.findOne({ where: { email } });
  if (!admin) {
    admin = await users.save(
      users.create({
        nome,
        email,
        senhaHash: await bcrypt.hash(senha, 10),
        roleGlobal: 'super_admin',
        ativo: true,
      }),
    );
    // eslint-disable-next-line no-console
    console.log(`[seed] super_admin criado: ${email} / ${senha}`);
  } else {
    // eslint-disable-next-line no-console
    console.log(`[seed] super_admin já existe: ${email}`);
  }

  let empresa = await companies.findOne({ where: { nome: 'Grupo Digital — Matriz' } });
  if (!empresa) {
    empresa = await companies.save(
      companies.create({ nome: 'Grupo Digital — Matriz', ativo: true }),
    );
    // eslint-disable-next-line no-console
    console.log(`[seed] empresa de exemplo criada: ${empresa.nome}`);
  }

  const link = await links.findOne({
    where: { userId: admin.id, companyId: empresa.id },
  });
  if (!link) {
    await links.save(
      links.create({ userId: admin.id, companyId: empresa.id, roleNaEmpresa: 'admin' }),
    );
    // eslint-disable-next-line no-console
    console.log('[seed] vínculo super_admin ↔ empresa criado');
  }

  await AppDataSource.destroy();
}

main().catch((err) => {
  // eslint-disable-next-line no-console
  console.error(err);
  process.exit(1);
});
