import { INestApplication, ValidationPipe } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';
import { PrismaService } from './../src/prisma/prisma.service';

// Runs the real HTTP stack (guards, pipes, controllers) with Prisma mocked,
// so no database is needed and the riskiest rules are checked end to end.
describe('Critical flows (e2e)', () => {
  let app: INestApplication<App>;
  let patronToken: string;
  let librarianToken: string;

  const prismaMock = {
    $connect: jest.fn(),
    $disconnect: jest.fn(),
    book: { create: jest.fn(), findUnique: jest.fn() },
    space: { findUnique: jest.fn() },
    booking: { findFirst: jest.fn(), create: jest.fn(), findMany: jest.fn() },
    borrowRequest: { findMany: jest.fn() },
  };

  beforeAll(async () => {
    process.env.JWT_SECRET = 'e2e-test-secret';
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(PrismaService)
      .useValue(prismaMock)
      .compile();

    app = moduleRef.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }),
    );
    await app.init();

    const jwt = app.get(JwtService);
    patronToken = await jwt.signAsync({ sub: 2, email: 'p@test.dev', role: 'PATRON' });
    librarianToken = await jwt.signAsync({ sub: 1, email: 'l@test.dev', role: 'LIBRARIAN' });
  });

  afterAll(async () => {
    await app.close();
  });

  beforeEach(() => jest.clearAllMocks());

  const validBook = { title: 'Cosmos', author: 'Carl Sagan', totalCopies: 2, genreId: 1 };

  describe('role checks', () => {
    it('rejects an unauthenticated request with 401', () =>
      request(app.getHttpServer()).post('/books').send(validBook).expect(401));

    it('rejects a PATRON creating a book with 403', () =>
      request(app.getHttpServer())
        .post('/books')
        .set('Authorization', `Bearer ${patronToken}`)
        .send(validBook)
        .expect(403));

    it('allows a LIBRARIAN to create a book', async () => {
      prismaMock.book.create.mockResolvedValue({ id: 1, ...validBook });
      await request(app.getHttpServer())
        .post('/books')
        .set('Authorization', `Bearer ${librarianToken}`)
        .send(validBook)
        .expect(201);
    });

    it('rejects a PATRON listing all borrow requests with 403', () =>
      request(app.getHttpServer())
        .get('/borrow-requests')
        .set('Authorization', `Bearer ${patronToken}`)
        .expect(403));

    it('rejects unknown fields (whitelist + forbidNonWhitelisted) with 400', () =>
      request(app.getHttpServer())
        .post('/books')
        .set('Authorization', `Bearer ${librarianToken}`)
        .send({ ...validBook, role: 'LIBRARIAN' })
        .expect(400));
  });

  describe('space booking conflicts', () => {
    const booking = {
      spaceId: 1,
      date: '2026-12-10',
      startTime: '2026-12-10T09:00:00.000Z',
      endTime: '2026-12-10T10:00:00.000Z',
    };

    it('returns 409 when the time overlaps an existing booking', async () => {
      prismaMock.space.findUnique.mockResolvedValue({ id: 1 });
      prismaMock.booking.findFirst.mockResolvedValue({ id: 50 });
      await request(app.getHttpServer())
        .post('/bookings')
        .set('Authorization', `Bearer ${patronToken}`)
        .send(booking)
        .expect(409);
    });

    it('returns 201 when the slot is free', async () => {
      prismaMock.space.findUnique.mockResolvedValue({ id: 1 });
      prismaMock.booking.findFirst.mockResolvedValue(null);
      prismaMock.booking.create.mockResolvedValue({ id: 51, ...booking });
      await request(app.getHttpServer())
        .post('/bookings')
        .set('Authorization', `Bearer ${patronToken}`)
        .send(booking)
        .expect(201);
    });

    it('returns 400 when end is not after start', () =>
      request(app.getHttpServer())
        .post('/bookings')
        .set('Authorization', `Bearer ${patronToken}`)
        .send({ ...booking, startTime: booking.endTime, endTime: booking.startTime })
        .expect(400));
  });
});
