"use client";

import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { ProductForm } from "@/src/components/ProductForm";
import { createProduct } from "@/src/services/products";
import type { ProductInput } from "@/src/types/product";

export default function NewProductPage() {
  const router = useRouter();

  async function handleCreate(data: ProductInput) {
    await createProduct(data);
    toast.success("Produto cadastrado com sucesso");
    router.push("/products");
  }

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Cadastrar Produto</h1>

      <ProductForm
        onSubmit={handleCreate}
        onCancel={() => router.push("/products")}
      />
    </div>
  );
}
