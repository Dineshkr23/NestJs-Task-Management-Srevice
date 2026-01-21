import { Module } from '@nestjs/common';
import { TasksModule } from './tasks/tasks.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { HealthModule } from './health/health.module';

@Module({
  imports: [
    AuthModule,
    TasksModule,
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: '80.65.208.112',
      port: 5432,
      username: 'postgres',
      password:
        'l44ceEczwZzAankKjQSp2AOX0vFP8h8sVwJ2kMeoZIl3VPSey4zh0P4naradELVp',
      database: 'postgres',
      autoLoadEntities: true,
      synchronize: true,
    }),
    HealthModule,
  ],
})
export class AppModule {}
