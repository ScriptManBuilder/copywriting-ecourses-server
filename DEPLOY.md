# 🚀 Инструкции по деплою Copywriting eCourses Backend

## Подготовка к деплою

### 1. Переменные окружения для продакшена

Убедитесь, что на вашем сервере настроены следующие переменные окружения:

```bash
# PostgreSQL Database
DATABASE_URL="postgresql://username:password@host:port/database_name"

# JWT Configuration
JWT_SECRET="copywriting_ecourses_jwt_secret_key_2024_unique_secure_random_string_xyz789"
JWT_EXPIRES_IN="7d"

# Server Configuration
PORT=3007
NODE_ENV=production

# CORS Configuration
ALLOWED_ORIGINS="https://copywriting-ecourses.com,https://www.copywriting-ecourses.com,http://copywriting-ecourses.com,http://www.copywriting-ecourses.com,https://api.copywriting-ecourses.com,https://copywriting-ecourses.vercel.app,https://copywriting-ecourses.netlify.app,https://copywriting-ecourses.onrender.com"

# Application Settings
APP_NAME="Copywriting eCourses Server"
APP_VERSION="1.0.0"

# Email Configuration
SMTP_HOST="smtp.gmail.com"
SMTP_PORT=587
SMTP_USER="noreply@copywriting-ecourses.com"
SMTP_PASS="your_app_password_here"

# File Upload Settings
MAX_FILE_SIZE=10485760
UPLOAD_FOLDER="uploads"

# Security Settings
BCRYPT_ROUNDS=12
SESSION_SECRET="copywriting_ecourses_session_secret_2024_unique_ghi012"

# API Keys
API_KEY="copywriting_ecourses_api_key_2024"
```

### 2. Команды для деплоя

```bash
# Установка зависимостей
npm install

# Генерация Prisma клиента
npx prisma generate

# Применение миграций к продакшен базе данных
npx prisma migrate deploy

# Запуск в продакшене
npm run start:prod
```

### 3. Для платформ деплоя (Render, Railway, Heroku и т.д.)

#### Build команда:
```bash
npm install && npx prisma generate && npm run build
```

#### Start команда:
```bash
npx prisma migrate deploy && npm run start:prod
```

#### Для Render.com специально:
- **Build Command**: `npm install && npx prisma generate && npm run build`
- **Start Command**: `npx prisma migrate deploy && npm run start:prod`

### 4. Настройка домена

Основной домен: `copywriting-ecourses.com`

CORS настроен для:
- https://copywriting-ecourses.com
- https://www.copywriting-ecourses.com
- https://api.copywriting-ecourses.com
- Поддомены для Vercel, Netlify, Render

### 5. База данных

- **Локальная разработка**: SQLite (автоматически создается)
- **Продакшен**: PostgreSQL (требует DATABASE_URL)

### 6. Миграции базы данных

При первом деплое выполните:
```bash
npx prisma migrate deploy
```

Это создаст таблицы в продакшен базе данных.

### 7. Проверка работоспособности

После деплоя проверьте:
- `GET /health` - проверка здоровья сервера
- `GET /` - основной роут

### 8. API Эндпоинты

- **Auth**: `/auth/signup`, `/auth/signin`, `/auth/profile`
- **Users**: `/users` (CRUD операции)
- **Health**: `/health`

---

## 🔧 Troubleshooting

### Если база данных не подключается:
1. Проверьте правильность DATABASE_URL
2. Убедитесь, что PostgreSQL сервер доступен
3. Проверьте права доступа пользователя БД

### Если CORS ошибки:
1. Убедитесь, что ваш домен добавлен в ALLOWED_ORIGINS
2. Проверьте, что используется HTTPS для продакшена

### Если сервер не запускается:
1. Проверьте все переменные окружения
2. Убедитесь, что PORT не занят
3. Проверьте логи на наличие ошибок