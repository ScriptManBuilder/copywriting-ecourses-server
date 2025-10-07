import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Получаем разрешенные origins из переменных окружения
  const allowedOrigins = process.env.ALLOWED_ORIGINS 
    ? process.env.ALLOWED_ORIGINS.split(',')
    : [ 
        'https://copywriting-ecourses.com',
        'https://www.copywriting-ecourses.com',
        'http://copywriting-ecourses.com',
        'http://www.copywriting-ecourses.com',
        'https://api.copywriting-ecourses.com',
        'https://copywriting-ecourses.vercel.app',
        'https://copywriting-ecourses.netlify.app',
        'https://copywriting-ecourses.onrender.com',
        'http://localhost:3000',
        'http://localhost:3001',
        'http://localhost:3007',
      ]; // fallback для разработки

  // Настройка CORS
  app.enableCors({
    origin: allowedOrigins,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: [
      'Content-Type', 
      'Authorization', 
      'X-Requested-With',
      'Accept',
      'Origin'
    ],
    credentials: true,
  });
  
  const port = process.env.PORT || 3007;
  await app.listen(port);
  
  console.log(`🚀 Copywriting eCourses Backend запущен на порту ${port}`);
  console.log(`🌐 CORS разрешен для: ${allowedOrigins.join(', ')}`);
  console.log(`📊 База данных: PostgreSQL`);
}
bootstrap();
