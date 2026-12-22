"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { Input } from "@/src/components/ui/Input";
import { Select } from "@/src/components/ui/Select";
import { Button } from "@/src/components/ui/Button";
import { Modal } from "@/src/components/ui/Modal";
import { Toast } from "@/src/components/ui/Toast";
import type { ProductInput } from "@/src/api/products";

// fixed list of categories (no API yet)
const categories = [
  { label: "Selecione...", value: "" },
  { label: "Eletrônicos", value: "electronics" },
  { label: "Escritório", value: "office" },
  { label: "Limpeza", value: "cleaning" },
];

type ProductFormProps = {
  initialData?: ProductInput; // only in the edit page
  onSubmit: (data: ProductInput) => Promise<void>;
  onDeactivate?: () => Promise<void>; // only in the edit page
};

export function ProductForm({
  initialData,
  onSubmit,
  onDeactivate,
}: ProductFormProps) {
  // if there is initialData, we are editing
  const isEditing = initialData !== undefined;

  // one state for each field (starts with the product data, if editing)
  const [name, setName] = useState(initialData?.name ?? "");
  const [sku, setSku] = useState(initialData?.sku ?? "");
  const [category, setCategory] = useState(initialData?.category ?? "");
  const [quantity, setQuantity] = useState(
    initialData ? String(initialData.quantity) : "",
  );
  const [minimumStock, setMinimumStock] = useState(
    initialData ? String(initialData.minimumStock) : "",
  );

  // error messages: { name: "Informe o nome", ... }
  const [errors, setErrors] = useState<Record<string, string>>({});

  // true while the request is running
  const [saving, setSaving] = useState(false);

  // false after the product is deactivated
  const [active, setActive] = useState(true);

  // confirmation modal
  const [modalOpen, setModalOpen] = useState(false);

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
  async function handleSubmit(e: FormEvent) {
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

    setSaving(true);

    try {
      // the page decides what to call (create or update)
      await onSubmit({
        name: name.trim(),
        sku: sku.trim(),
        category,
        quantity: Number(quantity),
        minimumStock: Number(minimumStock),
      });

      if (isEditing) {
        showToast("Produto atualizado com sucesso", "success");
      } else {
        showToast("Produto cadastrado com sucesso", "success");

        // clean the form (only when creating)
        setName("");
        setSku("");
        setCategory("");
        setQuantity("");
        setMinimumStock("");
      }
    } catch {
      showToast("Erro ao salvar o produto", "error");
    }

    setSaving(false);
  }

  // runs when the user confirms in the modal
  async function handleDeactivate() {
    setModalOpen(false);

    if (!onDeactivate) return;

    try {
      await onDeactivate();
      setActive(false);
      showToast("Produto desativado", "error");
    } catch {
      showToast("Erro ao desativar o produto", "error");
    }
  }

  return (
    <>
      {!active && (
        <p className="mb-4 text-sm font-medium text-red-600">
          Este produto está desativado.
        </p>
      )}

      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex max-w-xl flex-col gap-4"
      >
        <Input
          label="Nome"
          required
          disabled={!active}
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={errors.name}
        />

        <Input
          label="SKU"
          required
          disabled={!active}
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
            disabled={!active}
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
          disabled={!active}
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          error={errors.quantity}
        />

        <Input
          label="Estoque mínimo"
          type="number"
          min={0}
          required
          disabled={!active}
          value={minimumStock}
          onChange={(e) => setMinimumStock(e.target.value)}
          error={errors.minimumStock}
        />

        <div className="flex gap-3">
          <Button type="submit" disabled={saving || !active}>
            {saving
              ? "Salvando..."
              : isEditing
                ? "Salvar alterações"
                : "Cadastrar Produto"}
          </Button>

          {/* only in the edit page */}
          {isEditing && onDeactivate && (
            <Button
              variant="secondary"
              disabled={saving || !active}
              onClick={() => setModalOpen(true)}
            >
              Desativar produto
            </Button>
          )}
        </div>
      </form>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Desativar produto"
        confirmLabel="Desativar"
        onConfirm={handleDeactivate}
      >
        Tem certeza que quer desativar este produto?
      </Modal>

      <Toast
        open={toastOpen}
        onClose={() => setToastOpen(false)}
        message={toastMessage}
        type={toastType}
      />
    </>
  );
}
