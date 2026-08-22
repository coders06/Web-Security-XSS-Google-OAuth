import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`Server ishga tushdi: http://localhost:${port}`);
  console.log(`Google OAuth sinash: http://localhost:${port}/auth/google`);
}
bootstrap();
