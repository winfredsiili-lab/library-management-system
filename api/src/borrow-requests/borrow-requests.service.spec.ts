import {
  BadRequestException,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { PrismaService } from '../prisma/prisma.service';
import { BorrowRequestsService } from './borrow-requests.service';

const DAY = 24 * 60 * 60 * 1000;

describe('BorrowRequestsService', () => {
  let service: BorrowRequestsService;
  const prisma = {
    book: { findUnique: jest.fn() },
    borrowRequest: {
      findFirst: jest.fn(),
      findUnique: jest.fn(),
      findMany: jest.fn(),
      count: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
    },
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module = await Test.createTestingModule({
      providers: [
        BorrowRequestsService,
        { provide: PrismaService, useValue: prisma },
      ],
    }).compile();
    service = module.get(BorrowRequestsService);
  });

  describe('create', () => {
    it('throws NotFound for an unknown book', async () => {
      prisma.book.findUnique.mockResolvedValue(null);
      await expect(service.create(1, { bookId: 9 })).rejects.toBeInstanceOf(
        NotFoundException,
      );
    });

    it('rejects a duplicate active request by the same user', async () => {
      prisma.book.findUnique.mockResolvedValue({ id: 1, totalCopies: 3 });
      prisma.borrowRequest.findFirst.mockResolvedValue({ id: 4 });
      await expect(service.create(1, { bookId: 1 })).rejects.toBeInstanceOf(
        ConflictException,
      );
    });

    it('rejects when every copy is already on loan', async () => {
      prisma.book.findUnique.mockResolvedValue({ id: 1, totalCopies: 2 });
      prisma.borrowRequest.findFirst.mockResolvedValue(null);
      prisma.borrowRequest.count.mockResolvedValue(2);
      await expect(service.create(1, { bookId: 1 })).rejects.toBeInstanceOf(
        ConflictException,
      );
      expect(prisma.borrowRequest.create).not.toHaveBeenCalled();
    });

    it('creates a PENDING request for the authenticated user', async () => {
      prisma.book.findUnique.mockResolvedValue({ id: 1, totalCopies: 2 });
      prisma.borrowRequest.findFirst.mockResolvedValue(null);
      prisma.borrowRequest.count.mockResolvedValue(1);
      prisma.borrowRequest.create.mockResolvedValue({ id: 10 });
      await service.create(5, { bookId: 1 });
      expect(prisma.borrowRequest.create).toHaveBeenCalledWith(
        expect.objectContaining({ data: { bookId: 1, userId: 5 } }),
      );
    });
  });

  describe('update', () => {
    it('computes a fine when a book is returned late', async () => {
      // Due 2 days and 1 second ago -> 3 started days late -> 3 * 50 = 150
      prisma.borrowRequest.findUnique.mockResolvedValue({
        id: 1,
        status: 'BORROWED',
        dueDate: new Date(Date.now() - 2 * DAY - 1000),
      });
      prisma.borrowRequest.update.mockResolvedValue({ id: 1 });
      await service.update(1, { status: 'RETURNED' });
      expect(prisma.borrowRequest.update).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({ status: 'RETURNED', fineAmount: 150 }),
        }),
      );
    });

    it('charges no fine for an on-time return', async () => {
      prisma.borrowRequest.findUnique.mockResolvedValue({
        id: 1,
        status: 'BORROWED',
        dueDate: new Date(Date.now() + 5 * DAY),
      });
      prisma.borrowRequest.update.mockResolvedValue({ id: 1 });
      await service.update(1, { status: 'RETURNED' });
      expect(prisma.borrowRequest.update).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({ fineAmount: 0 }),
        }),
      );
    });

    it('sets a due date when a request is approved', async () => {
      prisma.borrowRequest.findUnique.mockResolvedValue({ id: 1, status: 'PENDING' });
      prisma.borrowRequest.update.mockResolvedValue({ id: 1 });
      await service.update(1, { status: 'APPROVED' });
      const call = prisma.borrowRequest.update.mock.calls[0][0];
      expect(call.data.dueDate).toBeInstanceOf(Date);
    });

    it('cannot return a request that was never approved', async () => {
      prisma.borrowRequest.findUnique.mockResolvedValue({
        id: 1,
        status: 'PENDING',
        dueDate: null,
      });
      await expect(service.update(1, { status: 'RETURNED' })).rejects.toBeInstanceOf(
        BadRequestException,
      );
    });

    it('cannot change a request that is already returned or rejected', async () => {
      prisma.borrowRequest.findUnique.mockResolvedValueOnce({ id: 1, status: 'RETURNED' });
      await expect(service.update(1, { status: 'APPROVED' })).rejects.toBeInstanceOf(
        BadRequestException,
      );
      prisma.borrowRequest.findUnique.mockResolvedValueOnce({ id: 2, status: 'REJECTED' });
      await expect(service.update(2, { status: 'APPROVED' })).rejects.toBeInstanceOf(
        BadRequestException,
      );
    });

    it('throws NotFound for an unknown request', async () => {
      prisma.borrowRequest.findUnique.mockResolvedValue(null);
      await expect(service.update(9, { status: 'APPROVED' })).rejects.toBeInstanceOf(
        NotFoundException,
      );
    });
  });
});
