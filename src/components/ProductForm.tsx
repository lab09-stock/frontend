"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { toast } from "react-toastify";
import { Input } from "@/src/components/ui/Input";
import { Select } from "@/src/components/ui/Select";
import { Button } from "@/src/components/ui/Button";
import { Textarea } from "@/src/components/ui/Textarea";
import { listCategories } from "@/src/services/categories";
import { getStockErrorMessage } from "@/src/services/stockApi";
import type { Category } from "@/src/types/category";
import type { Product, ProductInput } from "@/src/types/product";

type ProductFormProps = {
  product?: Product; // só na edição
  onSubmit: (data: ProductInput) => Promise<void>;
  onCancel: () => void;
};

export function ProductForm({ product, onSubmit, onCancel }: ProductFormProps) {
  const isEditing = product !== undefined;

  const [name, setName] = useState(product?.name ?? "");
  const [sku, setSku] = useState(product?.sku ?? "");
  const [categoryId, setCategoryId] = useState(product?.category.id ?? "");
  const [price, setPrice] = useState(product ? String(product.price) : "");
  const [minStock, setMinStock] = useState(
    product ? String(product.minStock) : "",
  );
  const [description, setDescription] = useState(product?.description ?? "");

  const [categories, setCategories] = useState<Category[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    listCategories()
      .then(setCategories)
      .catch((error) => toast.error(getStockErrorMessage(error)));
  }, []);

  // Mesmas regras da API
  function validate() {
    const found: Record<string, string> = {};

    if (!name.trim()) found.name = "Informe o nome";
    if (!sku.trim()) found.sku = "Informe o SKU";
    if (!categoryId) found.categoryId = "Escolha uma categoria";
    if (!(Number(price) > 0)) found.price = "Informe um preço maior que 0";
    if (!/^\d+$/.test(minStock)) {
      found.minStock = "Informe um número inteiro igual ou maior que 0";
    }

    return found;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSaving(true);
    try {
      await onSubmit({
        name: name.trim(),
        sku: sku.trim(),
        categoryId,
        price: Number(price),
        minStock: Number(minStock),
        description: description.trim(),
      });

      // O Next mantém a página em memória: o próximo cadastro começa vazio
      if (!isEditing) {
        setName("");
        setSku("");
        setCategoryId("");
        setPrice("");
        setMinStock("");
        setDescription("");
      }
    } catch (error) {
      toast.error(getStockErrorMessage(error));
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex max-w-xl flex-col gap-4"
    >
      <Input
        label="Nome"
        required
        value={name}
        onChange={(e) => setName(e.target.value)}
        error={errors.name}
      />

      <Input
        label="SKU"
        required
        value={sku}
        onChange={(e) => setSku(e.target.value)}
        error={errors.sku}
      />

      <div className="flex flex-col gap-1.5">
        <label htmlFor="category" className="text-sm font-medium text-gray-900">
          Categoria <span className="text-red-600">*</span>
        </label>
        <Select
          id="category"
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          options={[
            { label: "Selecione...", value: "" },
            ...categories.map((c) => ({ label: c.name, value: c.id })),
          ]}
        />
        {errors.categoryId && (
          <span className="text-sm text-red-600">{errors.categoryId}</span>
        )}
      </div>

      <Input
        label="Preço (R$)"
        type="number"
        min={0}
        step="0.01"
        required
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        error={errors.price}
      />

      <Input
        label="Estoque mínimo"
        type="number"
        min={0}
        required
        value={minStock}
        onChange={(e) => setMinStock(e.target.value)}
        error={errors.minStock}
      />

      <Textarea
        label="Descrição"
        rows={3}
        maxLength={500}
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <p className="text-xs text-gray-600">
        {isEditing
          ? `Estoque atual: ${product.stock}. `
          : "O produto começa com estoque 0. "}
        A quantidade só muda por movimentações.
      </p>

      <div className="flex gap-3">
        <Button type="submit" disabled={saving}>
          {saving
            ? "Salvando..."
            : isEditing
              ? "Salvar alterações"
              : "Cadastrar Produto"}
        </Button>
        <Button variant="secondary" disabled={saving} onClick={onCancel}>
          Cancelar
        </Button>
      </div>
    </form>
  );
}
