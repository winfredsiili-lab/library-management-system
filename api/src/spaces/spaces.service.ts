import { ConflictException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSpaceDto } from './dto/create-space.dto';

@Injectable()
export class SpacesService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.space.findMany({ orderBy: { name: 'asc' } });
  }

  async create(data: CreateSpaceDto) {
    try {
      return await this.prisma.space.create({ data });
    } catch (e) {
      const code =
        typeof e === 'object' && e !== null
          ? (e as { code?: string }).code
          : undefined;
      if (code === 'P2002') {
        throw new ConflictException('A space with this name already exists');
      }
      throw e;
    }
  }
}
