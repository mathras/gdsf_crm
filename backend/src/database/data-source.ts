import 'reflect-metadata';
import { DataSource, DataSourceOptions } from 'typeorm';
import { User } from '../modules/users/entities/user.entity';
import { Company } from '../modules/companies/entities/company.entity';
import { UserCompany } from '../modules/user-companies/entities/user-company.entity';
import { RefreshToken } from '../modules/auth/entities/refresh-token.entity';

export function typeOrmConfig(): DataSourceOptions {
  return {
    type: 'postgres',
    host: process.env.DB_HOST ?? 'localhost',
    port: Number(process.env.DB_PORT ?? 5432),
    username: process.env.DB_USER ?? 'gdnexo',
    password: process.env.DB_PASSWORD ?? 'gdnexo_dev',
    database: process.env.DB_NAME ?? 'gdnexo',
    entities: [User, Company, UserCompany, RefreshToken],
    migrations: [__dirname + '/migrations/*.{ts,js}'],
    synchronize: false,
    logging: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
  };
}

export const AppDataSource = new DataSource(typeOrmConfig());
