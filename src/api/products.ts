import { http } from "./client";

// data that the form sends (create and edit)
// TODO: confirm the field names with the backend
export type ProductInput = {
  name: string;
  sku: string;
  category: string;
  quantity: number;
  minimumStock: number;
};

// true = fake API. Change to false when the backend has /products
const USE_MOCK = true;

// TODO: confirm the real routes with the backend
const ROUTES = {
  products: "/products",
  product: (id: number) => `/products/${id}`,
  deactivate: (id: number) => `/products/${id}/deactivate`,
};

// fake delay, to look like a real request
function wait(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 600));
}

export async function createProduct(data: ProductInput): Promise<void> {
  if (USE_MOCK) {
    console.log("create product", data);
    await wait();
    return;
  }

  await http(ROUTES.products, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function updateProduct(id: number, data: ProductInput): Promise<void> {
  if (USE_MOCK) {
    console.log("update product", id, data);
    await wait();
    return;
  }

  await http(ROUTES.product(id), {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

// TODO: is it PATCH or DELETE? ask the backend
export async function deactivateProduct(id: number): Promise<void> {
  if (USE_MOCK) {
    console.log("deactivate product", id);
    await wait();
    return;
  }

  await http(ROUTES.deactivate(id), { method: "PATCH" });
}