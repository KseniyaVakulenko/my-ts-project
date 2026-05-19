// load-from-api.ts
import { getProducts, getProductById } from './api-client';
import { ProductSchema } from './schemas';
import { z } from 'zod';

async function loadProductsFromAPI() {
  try {
    console.log('📡 Загружаем продукты с API...');
    
    // Загружаем все продукты
    const products = await getProducts();
    
    console.log(`✅ Загружено ${products.length} продуктов:`);
    
    // Проверяем каждый продукт через Zod
    products.forEach((product, index) => {
      try {
        ProductSchema.parse(product);
        console.log(`  ${index + 1}. ${product.name} - ${product.price} руб. ✓`);
      } catch (error) {
        console.log(`  ${index + 1}. ${product.name} - ОШИБКА ВАЛИДАЦИИ!`);
        if (error instanceof z.ZodError) {
          // ИСПРАВЛЕНО: используем .issues вместо .errors
          console.log(`     ${error.issues[0].message}`);
        }
      }
    });
    
    return products;
  } catch (error) {
    console.error('❌ Ошибка при загрузке:', error);
    return [];
  }
}

async function loadSingleProduct() {
  try {
    console.log('\n📡 Загружаем продукт с id=1...');
    const product = await getProductById('1');
    console.log(`✅ Найден продукт: ${product.name} (${product.price} руб.)`);
    return product;
  } catch (error) {
    console.error('❌ Ошибка:', error);
  }
}

// Запускаем всё
async function main() {
  console.log('=== ЗАГРУЗКА ДАННЫХ С API ===\n');
  
  await loadProductsFromAPI();
  await loadSingleProduct();
}

// Запускаем
main();