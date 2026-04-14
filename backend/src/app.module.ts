import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { typeOrmConfig } from './database/data-source';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { CompaniesModule } from './modules/companies/companies.module';
import { UserCompaniesModule } from './modules/user-companies/user-companies.module';
import { LeadsModule } from './modules/leads/leads.module';
import { RequestsModule } from './modules/requests/requests.module';
import { ManagementModule } from './modules/management/management.module';
import { SettingsModule } from './modules/settings/settings.module';
import { ReportsModule } from './modules/reports/reports.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot(typeOrmConfig()),
    AuthModule,
    UsersModule,
    CompaniesModule,
    UserCompaniesModule,
    LeadsModule,
    RequestsModule,
    ManagementModule,
    SettingsModule,
    ReportsModule,
  ],
})
export class AppModule {}
