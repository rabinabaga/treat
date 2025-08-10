import { Injectable } from '@nestjs/common';
import { CreateDietDto } from './dto/create-diet.dto';
import { UpdateDietDto } from './dto/update-diet.dto';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class DietService {
  constructor(private readonly prisma: PrismaService) {}
  create(createDietDto: CreateDietDto) {
    return 'This action adds a new diet';
  }

  findAll() {
    return this.prisma.diet.findMany();
  }

  findOne(id: number) {
    return `This action returns a #${id} diet`;
  }

  update(id: number, updateDietDto: UpdateDietDto) {
    return `This action updates a #${id} diet`;
  }

  remove(id: number) {
    return `This action removes a #${id} diet`;
  }
}
