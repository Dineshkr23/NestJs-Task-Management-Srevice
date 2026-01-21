import { Injectable } from '@nestjs/common';

@Injectable()
export class HealthService {
  healthCheck(): { status: number; message: string } {
    return {
      status: 200,
      message: 'Service Running',
    };
  }
}
