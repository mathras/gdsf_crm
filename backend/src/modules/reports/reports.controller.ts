import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@Controller('reports')
@UseGuards(JwtAuthGuard)
export class ReportsController {
  @Get()
  get() {
    return { items: [], message: 'Relatórios — em desenvolvimento' };
  }
}
