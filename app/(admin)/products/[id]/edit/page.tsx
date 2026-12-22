"use client";

import { Suspense } from "react";
import { useParams } from "next/navigation";
import { ProductForm } from "@/src/components/ProductForm";
import { updateProduct, deactivateProduct } from "@/src/api/products";
import type { ProductInput } from "@/src/api/products";

// fake product (the API will send this later)
const mockProduct: ProductInput = {
  name: 'Monitor Dell UltraSharp 27"',
  sku: "MON-DEL-27",
  category: "electronics",
  quantity: 24,
  minimumStock: 10,
};

// useParams needs Suspense: the id is only known when the page is opened
export default function EditProductPage() {
  return (
    <Suspense fallback={<p>Carregando...</p>}>
      <EditProduct />
    </Suspense>
  );
}

function EditProduct() {
  // reads the id from the url: /products/1/edit -> id = 1
  const params = useParams();
  const id = Number(params.id);

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Editar Produto #{id}</h1>

      <ProductForm
        initialData={mockProduct}
        onSubmit={(data) => updateProduct(id, data)}
        onDeactivate={() => deactivateProduct(id)}
      />
    </div>
  );
}