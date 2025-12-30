import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TasksModule } from './module/TasksModule';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '3306'),
      username: process.env.DB_USERNAME || 'root',
      password: process.env.DB_PASSWORD || 'abc123',
      database: process.env.DB_DATABASE || 'task-track',
      entities: [__dirname + '/**/*Entity{.ts,.js}'],
      synchronize: false, // typeorm auto-sync if true
    }),
    TasksModule,
  ],
})
export class AppModule {}
