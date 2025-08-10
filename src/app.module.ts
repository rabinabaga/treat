import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DietModule } from './diet/diet.module';
import { PrismaService } from './prisma.service';

@Module({
  imports: [DietModule],
  controllers: [AppController],
  exports: [PrismaService],
  providers: [AppService, PrismaService],
})
export class AppModule {}
