import {
  BadRequestException,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { PrismaService } from '../prisma/prisma.service';
import { BookingsService } from './bookings.service';

describe('BookingsService', () => {
  let service: BookingsService;
  const prisma = {
    space: { findUnique: jest.fn() },
    booking: { findFirst: jest.fn(), create: jest.fn(), findMany: jest.fn() },
  };
  const dto = {
    spaceId: 1,
    date: '2026-12-10',
    startTime: '2026-12-10T09:00:00.000Z',
    endTime: '2026-12-10T10:00:00.000Z',
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module = await Test.createTestingModule({
      providers: [BookingsService, { provide: PrismaService, useValue: prisma }],
    }).compile();
    service = module.get(BookingsService);
  });

  it('rejects a booking whose start is not before its end', async () => {
    await expect(
      service.create(1, { ...dto, startTime: dto.endTime, endTime: dto.startTime }),
    ).rejects.toBeInstanceOf(BadRequestException);
    expect(prisma.booking.create).not.toHaveBeenCalled();
  });

  it('throws NotFound when the space does not exist', async () => {
    prisma.space.findUnique.mockResolvedValue(null);
    await expect(service.create(1, dto)).rejects.toBeInstanceOf(NotFoundException);
  });

  it('throws Conflict when an overlapping confirmed booking exists', async () => {
    prisma.space.findUnique.mockResolvedValue({ id: 1 });
    prisma.booking.findFirst.mockResolvedValue({ id: 99 });
    await expect(service.create(1, dto)).rejects.toBeInstanceOf(ConflictException);
    expect(prisma.booking.create).not.toHaveBeenCalled();
  });

  it('queries for overlap using start < requested end AND end > requested start', async () => {
    prisma.space.findUnique.mockResolvedValue({ id: 1 });
    prisma.booking.findFirst.mockResolvedValue(null);
    prisma.booking.create.mockResolvedValue({ id: 5 });
    await service.create(7, dto);
    expect(prisma.booking.findFirst).toHaveBeenCalledWith({
      where: expect.objectContaining({
        spaceId: 1,
        status: 'CONFIRMED',
        startTime: { lt: new Date(dto.endTime) },
        endTime: { gt: new Date(dto.startTime) },
      }),
    });
    expect(prisma.booking.create).toHaveBeenCalledTimes(1);
  });

  it('lists only the caller\'s bookings in findMine', async () => {
    prisma.booking.findMany.mockResolvedValue([]);
    await service.findMine(7);
    expect(prisma.booking.findMany).toHaveBeenCalledWith(
      expect.objectContaining({ where: { userId: 7 } }),
    );
  });
});
