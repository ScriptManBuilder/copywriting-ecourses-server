const { Client } = require('pg');
require('dotenv').config();

async function createDatabaseIfNotExists() {
  // Проверяем наличие DATABASE_URL
  const dbUrl = process.env.DATABASE_URL;
  if (!dbUrl) {
    console.log('⚠️  DATABASE_URL не задан. Пропускаем создание базы данных.');
    console.log('� Убедитесь, что DATABASE_URL настроен для продакшена.');
    return;
  }

  console.log('�🗃️  Настройка PostgreSQL базы данных для Copywriting eCourses...');
  
  try {
    // Парсим DATABASE_URL для получения параметров подключения
    let urlParts = dbUrl.match(/postgresql:\/\/(.+):(.+)@(.+):(\d+)\/(.+)(?:\?.*)?$/);
    let username, password, host, port, dbname;
    
    if (urlParts) {
      [, username, password, host, port, dbname] = urlParts;
    } else {
      // Пробуем формат без пароля
      urlParts = dbUrl.match(/postgresql:\/\/(.+)@(.+):(\d+)\/(.+)(?:\?.*)?$/);
      if (urlParts) {
        [, username, host, port, dbname] = urlParts;
        password = null;
      } else {
        console.error('❌ Неверный формат DATABASE_URL');
        console.error('Expected format: postgresql://username:password@host:port/database');
        return;
      }
    }

    console.log(`🔗 Подключение к: ${host}:${port} как ${username}`);
    console.log(`📦 Проверка базы данных: ${dbname}`);
    
    // Подключаемся к системной базе postgres
    const adminClient = new Client({
      user: username,
      password: password,
      host: host,
      port: parseInt(port),
      database: 'postgres'
    });

    await adminClient.connect();
    console.log('🔌 Подключен к PostgreSQL серверу');

    // Проверяем существует ли база данных
    const checkDb = await adminClient.query(
      'SELECT 1 FROM pg_database WHERE datname = $1',
      [dbname]
    );

    if (checkDb.rows.length === 0) {
      // Создаем базу данных если она не существует
      await adminClient.query(`CREATE DATABASE "${dbname}"`);
      console.log(`✅ База данных "${dbname}" создана успешно!`);
    } else {
      console.log(`✅ База данных "${dbname}" уже существует.`);
    }

    await adminClient.end();
    console.log('🎉 База данных готова к использованию!');
    
  } catch (error) {
    console.error('❌ Ошибка при создании базы данных:', error.message);
    if (error.code === 'ECONNREFUSED') {
      console.error('Убедитесь, что PostgreSQL запущен и доступен.');
    }
    process.exit(1);
  }
}

// Запускаем только если файл вызван напрямую
if (require.main === module) {
  createDatabaseIfNotExists();
}

module.exports = createDatabaseIfNotExists;