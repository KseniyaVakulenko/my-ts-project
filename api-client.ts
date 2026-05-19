// api-client.ts

const API_URL = 'http://localhost:3000';

export interface Product {
  id: string;
  name: string;
  price: number;
  inStock: boolean;
  category: string;
}

// GET все продукты
export async function getProducts(): Promise<Product[]> {
  const response = await fetch(`${API_URL}/products`);
  
  if (!response.ok) {
    throw new Error(`Ошибка загрузки: ${response.status}`);
  }
  
  const products = await response.json();
  return products;
}

// GET продукт по ID
export async function getProductById(id: string): Promise<Product> {
  const response = await fetch(`${API_URL}/products/${id}`);
  
  if (!response.ok) {
    throw new Error(`Продукт с id ${id} не найден`);
  }
  
  const product = await response.json();
  return product;
}

// POST создать новый продукт
export async function createProduct(product: Omit<Product, 'id'>): Promise<Product> {
  const response = await fetch(`${API_URL}/products`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(product),
  });
  
  if (!response.ok) {
    throw new Error(`Ошибка создания: ${response.status}`);
  }
  
  const newProduct = await response.json();
  return newProduct;
}

// PUT обновить продукт
export async function updateProduct(id: string, product: Partial<Product>): Promise<Product> {
  const response = await fetch(`${API_URL}/products/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(product),
  });
  
  if (!response.ok) {
    throw new Error(`Ошибка обновления: ${response.status}`);
  }
  
  const updatedProduct = await response.json();
  return updatedProduct;
}

// DELETE удалить продукт
export async function deleteProduct(id: string): Promise<void> {
  const response = await fetch(`${API_URL}/products/${id}`, {
    method: 'DELETE',
  });
  
  if (!response.ok) {
    throw new Error(`Ошибка удаления: ${response.status}`);
  }
}