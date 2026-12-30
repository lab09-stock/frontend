"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { ProductForm } from "@/src/components/ProductForm";
import { Button } from "@/src/components/ui/Button";
import { Loading } from "@/src/components/ui/Loading";
import { getProduct, updateProduct } from "@/src/services/products";
import { getStockErrorMessage } from "@/src/services/stockApi";
import type { Product, ProductInput } from "@/src/types/product";

// useParams precisa de Suspense: o id só é conhecido ao abrir a página
export default function EditProductPage() {
  return (
    <Suspense fallback={<Loading text="Carregando..." />}>
      <EditProduct />
    </Suspense>
  );
}

function EditProduct() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let current = true;

    getProduct(id)
      .then((data) => {
        if (!current) return;
        setProduct(data);
        setLoadError("");
      })
      .catch((error) => {
        if (current) setLoadError(getStockErrorMessage(error));
      });

    // Ao sair, descarta os dados para não editar uma versão antiga
    return () => {
      current = false;
      setProduct(null);
    };
  }, [id]);

  const backToList = () => router.push("/products");

  async function handleUpdate(data: ProductInput) {
    await updateProduct(id, data);
    toast.success("Produto atualizado com sucesso");
    backToList();
  }

  function content() {
    if (loadError) {
      return (
        <div role="alert" className="flex flex-col items-start gap-3">
          <p className="text-sm text-red-600">{loadError}</p>
          <Button onClick={backToList}>Voltar para produtos</Button>
        </div>
      );
    }

    if (!product) return <Loading text="Carregando produto..." />;

    return (
      <ProductForm
        key={product.id}
        product={product}
        onSubmit={handleUpdate}
        onCancel={backToList}
      />
    );
  }

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Editar Produto</h1>
      {content()}
    </div>
  );
}
