import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { UserCompaniesService } from './user-companies.service';
import { LinkUserCompanyDto } from './dto/link-user-company.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CompanyRole } from './entities/user-company.entity';

@Controller('user-companies')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin', 'super_admin')
export class UserCompaniesController {
  constructor(private readonly service: UserCompaniesService) {}

  @Post()
  link(@Body() dto: LinkUserCompanyDto) {
    return this.service.link(dto);
  }

  @Patch(':userId/:companyId')
  updateRole(
    @Param('userId') userId: string,
    @Param('companyId') companyId: string,
    @Body('roleNaEmpresa') role: CompanyRole,
  ) {
    return this.service.updateRole(userId, companyId, role);
  }

  @Delete(':userId/:companyId')
  unlink(@Param('userId') userId: string, @Param('companyId') companyId: string) {
    return this.service.unlink(userId, companyId);
  }

  @Get('by-user/:userId')
  byUser(@Param('userId') userId: string) {
    return this.service.listByUser(userId);
  }

  @Get('by-company/:companyId')
  byCompany(@Param('companyId') companyId: string) {
    return this.service.listByCompany(companyId);
  }
}
