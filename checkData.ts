import fs from 'fs';
import { DataSchema } from './schemas';

// 1. ЧИТАЕМ JSON-ФАЙЛ
const rawData = fs.readFileSync('./data.json', 'utf-8');
const jsonData = JSON.parse(rawData);

// 2. ПРОВЕРЯЕМ ДАННЫЕ ЧЕРЕЗ ZOD
const result = DataSchema.safeParse(jsonData);

if (!result.success) {
  console.error('❌ Ошибка в данных:');
  console.error(result.error.format());
  process.exit(1);
}

// 3. TypeScript ТЕПЕРЬ ЗНАЕТ, что если мы дошли сюда, то data ТОЧНО существует
//    и имеет правильную структуру
const validData = result.data; // 👈 TypeScript теперь уверен

console.log('✅ Данные верны!');
console.log('Список товаров:');

// Безопасно проходим по продуктам
if (validData && validData.products) {
  validData.products.forEach((product) => {
    console.log(`- ${product.name} (${product.price} руб.)`);
  });
}