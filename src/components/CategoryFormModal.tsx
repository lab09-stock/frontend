"use client";

import { useState, type FormEvent } from "react";
import { Input } from "./ui/Input";
import { Modal } from "./ui/Modal";
import type { Category, CategoryInput } from "../types/category";

type CategoryFormModalProps = {
  category?: Category; // só na edição
  saving: boolean;
  onClose: () => void;
  onSave: (data: CategoryInput) => void;
};

export function CategoryFormModal({
  category,
  saving,
  onClose,
  onSave,
}: CategoryFormModalProps) {
  const [name, setName] = useState(category?.name ?? "");
  const [error, setError] = useState("");

  function submit() {
    const trimmedName = name.trim();
    if (!trimmedName) {
      setError("Informe o nome da categoria");
      return;
    }
    if (trimmedName.length < 3) {
      setError("Use pelo menos 3 caracteres");
      return;
    }

    onSave({ name: trimmedName });
  }

  // Permite salvar com Enter
  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    submit();
  }

  return (
    <Modal
      open
      loading={saving}
      onClose={onClose}
      title={category ? "Editar categoria" : "Nova categoria"}
      confirmLabel={saving ? "Salvando..." : "Salvar"}
      onConfirm={submit}
    >
      <form onSubmit={handleSubmit} noValidate>
        <Input
          label="Nome"
          required
          autoFocus
          placeholder="Ex: Eletrônicos"
          disabled={saving}
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setError("");
          }}
          error={error}
        />
      </form>
    </Modal>
  );
}
