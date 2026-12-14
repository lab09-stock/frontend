"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { Input } from "@/src/components/ui/Input";
import { Select } from "@/src/components/ui/Select";
import { Button } from "@/src/components/ui/Button";
import { Toast } from "@/src/components/ui/Toast";

// fixed list of categories (no API yet)
const categories = [
  { label: "Selecione...", value: "" },
  { label: "Eletrônicos", value: "electronics" },
  { label: "Escritório", value: "office" },
  { label: "Limpeza", value: "cleaning" },
];

export default function NewProductPage() {
  // one state for each field of the form
  const [name, setName] = useState("");
  const [sku, setSku] = useState("");
  const [category, setCategory] = useState("");
  const [quantity, setQuantity] = useState("");
  const [minimumStock, setMinimumStock] = useState("");

  // error messages: { name: "Informe o nome", ... }
  const [errors, setErrors] = useState<Record<string, string>>({});

  // toast (success or error message at the top right)
  const [toastOpen, setToastOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState<"success" | "error">("success");

  function showToast(message: string, type: "success" | "error") {
    setToastMessage(message);
    setToastType(type);
    setToastOpen(true);
  }

  // runs when the user clicks the submit button
  function handleSubmit(e: FormEvent) {
    e.preventDefault(); // stops the page from reloading

    // check required fields
    const newErrors: Record<string, string> = {};

    if (name.trim() === "") newErrors.name = "Informe o nome";
    if (sku.trim() === "") newErrors.sku = "Informe o SKU";
    if (category === "") newErrors.category = "Escolha uma categoria";

    // empty or negative is not allowed
    if (quantity === "" || Number(quantity) < 0) {
      newErrors.quantity = "Informe um valor igual ou maior que 0";
    }
    if (minimumStock === "" || Number(minimumStock) < 0) {
      newErrors.minimumStock = "Informe um valor igual ou maior que 0";
    }

    setErrors(newErrors);

    // if there is any error, stop here
    if (Object.keys(newErrors).length > 0) {
      showToast("Corrija os campos em vermelho", "error");
      return;
    }

    // TODO: send to the API (after the swagger)
    console.log({ name, sku, category, quantity, minimumStock });

    showToast("Produto cadastrado com sucesso", "success");

    // clean the form
    setName("");
    setSku("");
    setCategory("");
    setQuantity("");
    setMinimumStock("");
  }

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Cadastrar Produto</h1>

      <form onSubmit={handleSubmit} className="flex max-w-xl flex-col gap-4">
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

        {/* Select has no label/error props, so we add them here */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="category" className="text-sm font-medium text-gray-900">
            Categoria <span className="text-red-600">*</span>
          </label>
          <Select
            id="category"
            options={categories}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
          {errors.category && (
            <span className="text-sm text-red-600">{errors.category}</span>
          )}
        </div>

        <Input
          label="Quantidade"
          type="number"
          min={0}
          required
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          error={errors.quantity}
        />

        <Input
          label="Estoque mínimo"
          type="number"
          min={0}
          required
          value={minimumStock}
          onChange={(e) => setMinimumStock(e.target.value)}
          error={errors.minimumStock}
        />

        <Button type="submit">Cadastrar Produto</Button>
      </form>

      <Toast
        open={toastOpen}
        onClose={() => setToastOpen(false)}
        message={toastMessage}
        type={toastType}
      />
    </div>
  );
}