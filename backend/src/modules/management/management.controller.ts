import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@Controller('management')
@UseGuards(JwtAuthGuard)
export class ManagementController {
  @Get('base-morta')
  baseMorta() {
    return { items: [], message: 'Em desenvolvimento' };
  }

  @Get('transferir-lead')
  transferir() {
    return { message: 'Em desenvolvimento' };
  }

  @Get('fechamento-massa')
  fechamentoMassa() {
    return { message: 'Em desenvolvimento' };
  }
}
