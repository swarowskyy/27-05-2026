import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();//habilita o cors para que o angular acesse o servidor
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
