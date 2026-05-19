import { z } from 'zod';

// ОПИСЫВАЕМ КАК ДОЛЖЕН ВЫГЛЯДЕТЬ ОДИН ТОВАР
export const ProductSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  price: z.number().positive(),
  inStock: z.boolean(),
  category: z.enum(['electronics', 'clothing', 'books'])
});

// ОПИСЫВАЕМ ВЕСЬ ФАЙЛ
export const DataSchema = z.object({
  products: z.array(ProductSchema)
});