import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@Controller('leads')
@UseGuards(JwtAuthGuard)
export class LeadsController {
  // TODO: implementar cliente / distribuição / importação
  @Get('clientes')
  clientes() {
    return { items: [], total: 0, message: 'Em desenvolvimento' };
  }

  @Get('distribuicao')
  distribuicao() {
    return { items: [], message: 'Em desenvolvimento' };
  }

  @Get('importacao')
  importacao() {
    return { message: 'Em desenvolvimento' };
  }
}
