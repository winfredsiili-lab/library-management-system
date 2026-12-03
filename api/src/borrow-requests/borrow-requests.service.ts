import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { BorrowStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto';
import { calculateFine } from './fine-calculator';

const LOAN_PERIOD_DAYS = 14;
const FINE_RATE_PER_DAY = 50;
const ACTIVE_STATUSES: BorrowStatus[] = [
  BorrowStatus.PENDING,
  BorrowStatus.APPROVED,
  BorrowStatus.BORROWED,
];
const ON_LOAN_STATUSES: BorrowStatus[] = [
  BorrowStatus.APPROVED,
  BorrowStatus.BORROWED,
];

@Injectable()
export class BorrowRequestsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: number, data: CreateBorrowRequestDto) {
    const book = await this.prisma.book.findUnique({
      where: { id: data.bookId },
    });

    if (!book) {
      throw new NotFoundException('Book not found');
    }

    const existing = await this.prisma.borrowRequest.findFirst({
      where: {
        userId,
        bookId: data.bookId,
        status: { in: ACTIVE_STATUSES },
      },
    });
    if (existing) {
      throw new ConflictException(
        'You already have an active request for this book',
      );
    }

    const onLoan = await this.prisma.borrowRequest.count({
      where: { bookId: data.bookId, status: { in: ON_LOAN_STATUSES } },
    });
    if (onLoan >= book.totalCopies) {
      throw new ConflictException(
        'No copies of this book are currently available',
      );
    }

    return this.prisma.borrowRequest.create({
      data: {
        bookId: data.bookId,
        userId,
      },
      include: { book: true },
    });
  }

  findMine(userId: number) {
    return this.prisma.borrowRequest.findMany({
      where: { userId },
      include: { book: true },
      orderBy: { requestedAt: 'desc' },
    });
  }

  findAll() {
    return this.prisma.borrowRequest.findMany({
      include: { book: true, user: true },
      orderBy: { requestedAt: 'desc' },
    });
  }

  async update(id: number, data: UpdateBorrowRequestDto) {
    const request = await this.prisma.borrowRequest.findUnique({
      where: { id },
    });

    if (!request) {
      throw new NotFoundException('Borrow request not found');
    }

    if (request.status === BorrowStatus.RETURNED) {
      throw new BadRequestException('This book has already been returned');
    }
    if (request.status === BorrowStatus.REJECTED) {
      throw new BadRequestException('This request cannot be reopened');
    }
    if (data.status === BorrowStatus.PENDING) {
      throw new BadRequestException(
        'A request cannot be moved back to pending',
      );
    }

    const now = new Date();
    const updateData: {
      status: BorrowStatus;
      dueDate?: Date;
      returnedAt?: Date;
      fineAmount?: number;
    } = { status: data.status };

    if (
      data.status === BorrowStatus.APPROVED ||
      data.status === BorrowStatus.BORROWED
    ) {
      const dueDate = new Date(now);
      dueDate.setDate(dueDate.getDate() + LOAN_PERIOD_DAYS);
      updateData.dueDate = dueDate;
    }

    if (data.status === BorrowStatus.RETURNED) {
      if (!request.dueDate) {
        throw new BadRequestException(
          'The request must be approved or borrowed before it can be returned',
        );
      }

      updateData.returnedAt = now;
      updateData.fineAmount = calculateFine(
        request.dueDate,
        now,
        FINE_RATE_PER_DAY,
      );
    }

    return this.prisma.borrowRequest.update({
      where: { id },
      data: updateData,
      include: { book: true, user: true },
    });
  }
}
