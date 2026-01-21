import { Controller, Get } from '@nestjs/common';
import { HealthService } from './health.service';

@Controller('health')
export class HealthController {
  constructor(private healthService: HealthService) {}

  @Get()
  healthCheck(): { status: number; message: string } {
    return this.healthService.healthCheck();
  }
}
