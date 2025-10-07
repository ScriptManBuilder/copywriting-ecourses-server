@echo off
echo 🚀 Подготовка Copywriting eCourses Backend к деплою...

echo.
echo ⬇️ Установка зависимостей...
call npm install

echo.
echo 🔧 Генерация Prisma клиента...
call npx prisma generate

echo.
echo 🏗️ Сборка проекта...
call npm run build

echo.
echo ✅ Проект готов к деплою!
echo.
echo 📝 Следующие шаги:
echo 1. Загрузите проект на ваш сервер деплоя
echo 2. Установите переменные окружения (см. DEPLOY.md)
echo 3. Выполните: npx prisma migrate deploy
echo 4. Запустите: npm run start:prod
echo.
echo 🌐 Ваш API будет доступен на: https://copywriting-ecourses.com
echo.
pause