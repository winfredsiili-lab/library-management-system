import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { BorrowStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateReviewDto } from './dto/create-review.dto';

const REVIEWER_SELECT = { select: { id: true, name: true } };

@Injectable()
export class ReviewsService {
  constructor(private readonly prisma: PrismaService) {}

  async findForBook(bookId: number) {
    await this.ensureBookExists(bookId);

    const [data, aggregate] = await Promise.all([
      this.prisma.review.findMany({
        where: { bookId },
        include: { user: REVIEWER_SELECT },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.review.aggregate({
        where: { bookId },
        _avg: { rating: true },
        _count: { _all: true },
      }),
    ]);

    const average = aggregate._avg.rating;
    return {
      data,
      averageRating: average === null ? null : Math.round(average * 10) / 10,
      count: aggregate._count._all,
    };
  }

  // One review per user per book: posting again updates the existing review.
  async upsert(userId: number, bookId: number, dto: CreateReviewDto) {
    await this.ensureBookExists(bookId);

    const borrowed = await this.prisma.borrowRequest.findFirst({
      where: {
        userId,
        bookId,
        status: { in: [BorrowStatus.BORROWED, BorrowStatus.RETURNED] },
      },
    });
    if (!borrowed) {
      throw new ForbiddenException(
        'You can only review books you have borrowed',
      );
    }

    return this.prisma.review.upsert({
      where: { bookId_userId: { bookId, userId } },
      update: { rating: dto.rating, comment: dto.comment },
      create: { bookId, userId, rating: dto.rating, comment: dto.comment },
      include: { user: REVIEWER_SELECT },
    });
  }

  private async ensureBookExists(bookId: number) {
    const book = await this.prisma.book.findUnique({ where: { id: bookId } });
    if (!book) throw new NotFoundException(`Book with ID ${bookId} was not found`);
  }
}
