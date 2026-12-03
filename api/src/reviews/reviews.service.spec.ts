import { ForbiddenException, NotFoundException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { PrismaService } from '../prisma/prisma.service';
import { ReviewsService } from './reviews.service';

describe('ReviewsService', () => {
  let service: ReviewsService;
  const prisma = {
    book: { findUnique: jest.fn() },
    borrowRequest: { findFirst: jest.fn() },
    review: { findMany: jest.fn(), aggregate: jest.fn(), upsert: jest.fn() },
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module = await Test.createTestingModule({
      providers: [ReviewsService, { provide: PrismaService, useValue: prisma }],
    }).compile();
    service = module.get(ReviewsService);
  });

  it('throws NotFound when reviewing an unknown book', async () => {
    prisma.book.findUnique.mockResolvedValue(null);
    await expect(service.upsert(1, 9, { rating: 5 })).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });

  it('forbids reviewing a book the user never borrowed', async () => {
    prisma.book.findUnique.mockResolvedValue({ id: 1 });
    prisma.borrowRequest.findFirst.mockResolvedValue(null);
    await expect(service.upsert(1, 1, { rating: 4 })).rejects.toBeInstanceOf(
      ForbiddenException,
    );
    expect(prisma.review.upsert).not.toHaveBeenCalled();
  });

  it('upserts one review per user per book when eligible', async () => {
    prisma.book.findUnique.mockResolvedValue({ id: 1 });
    prisma.borrowRequest.findFirst.mockResolvedValue({ id: 3 });
    prisma.review.upsert.mockResolvedValue({ id: 8 });
    await service.upsert(2, 1, { rating: 4, comment: 'Good' });
    expect(prisma.review.upsert).toHaveBeenCalledWith(
      expect.objectContaining({ where: { bookId_userId: { bookId: 1, userId: 2 } } }),
    );
  });

  it('returns the average rounded to one decimal and the count', async () => {
    prisma.book.findUnique.mockResolvedValue({ id: 1 });
    prisma.review.findMany.mockResolvedValue([]);
    prisma.review.aggregate.mockResolvedValue({ _avg: { rating: 4.333 }, _count: { _all: 3 } });
    const result = await service.findForBook(1);
    expect(result.averageRating).toBe(4.3);
    expect(result.count).toBe(3);
  });

  it('returns a null average when there are no reviews', async () => {
    prisma.book.findUnique.mockResolvedValue({ id: 1 });
    prisma.review.findMany.mockResolvedValue([]);
    prisma.review.aggregate.mockResolvedValue({ _avg: { rating: null }, _count: { _all: 0 } });
    const result = await service.findForBook(1);
    expect(result.averageRating).toBeNull();
  });
});
