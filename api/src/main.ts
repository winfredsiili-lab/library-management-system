import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }),
  );
  // CLIENT_URL: comma-separated list of allowed origins. Unset = allow all (local dev only).
  const origins = process.env.CLIENT_URL?.split(',').map((o) => o.trim());
  app.enableCors({ origin: origins?.length ? origins : true });
  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
