"use client";

import { ProductForm } from "@/src/components/ProductForm";
import { createProduct } from "@/src/api/products";

export default function NewProductPage() {
  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Cadastrar Produto</h1>

      <ProductForm onSubmit={createProduct} />
    </div>
  );
}