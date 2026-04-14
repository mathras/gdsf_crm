import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@Controller('requests')
@UseGuards(JwtAuthGuard)
export class RequestsController {
  @Get()
  list() {
    return { items: [], message: 'Central de solicitações — em desenvolvimento' };
  }
}
