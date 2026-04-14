import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserCompaniesController } from './user-companies.controller';
import { UserCompaniesService } from './user-companies.service';
import { UserCompany } from './entities/user-company.entity';

@Module({
  imports: [TypeOrmModule.forFeature([UserCompany])],
  controllers: [UserCompaniesController],
  providers: [UserCompaniesService],
  exports: [UserCompaniesService],
})
export class UserCompaniesModule {}
