import { Module } from '@nestjs/common';
import { DietService } from './diet.service';
import { DietController } from './diet.controller';
import { PrismaService } from 'src/prisma.service';

@Module({
  controllers: [DietController],
  providers: [DietService, PrismaService],
})
export class DietModule {}
