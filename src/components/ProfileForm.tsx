"use client";

import { useState, type FormEvent } from "react";
import { toast } from "react-toastify";
import { Button } from "./ui/Button";
import { Input } from "./ui/Input";
import { WideCard } from "./ui/WideCard";
import { getApiError } from "../lib/apiErrorHandler";
import { roleLabels, type User } from "../services/me";
import { updateProfile } from "../services/profile";

type ProfileFormProps = {
  user: User;
  onSaved: () => void;
};

export function ProfileForm({ user, onSaved }: ProfileFormProps) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [saving, setSaving] = useState(false);

  const data = { name: name.trim(), email: email.trim().toLowerCase() };
  const changed = data.name !== user.name || data.email !== user.email;

  // Mesmas regras da API
  function validate() {
    const found: typeof errors = {};
    if (!data.name) found.name = "Informe o nome";
    else if (data.name.length > 100) found.name = "Use no máximo 100 caracteres";
    if (data.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      found.email = "Informe um e-mail válido";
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
      await updateProfile(data);
      toast.success("Perfil atualizado com sucesso");
      onSaved();
    } catch (error) {
      const { status, message } = getApiError(error);
      if (status === 409) setErrors({ email: "Este e-mail já está em uso" });
      else toast.error(message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <WideCard>
      <h2 className="mb-1 text-lg font-semibold">Dados pessoais</h2>
      <p className="mb-6 text-sm text-gray-600">
        Perfil de acesso: {roleLabels[user.role] ?? user.role}
      </p>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <Input
          label="Nome"
          required
          autoComplete="name"
          disabled={saving}
          value={name}
          error={errors.name}
          onChange={(e) => setName(e.target.value)}
        />
        <Input
          label="E-mail"
          type="email"
          required
          autoComplete="email"
          disabled={saving}
          value={email}
          error={errors.email}
          message="É o e-mail usado para entrar no sistema"
          onChange={(e) => setEmail(e.target.value)}
        />
        <div>
          <Button type="submit" disabled={saving || !changed}>
            {saving ? "Salvando..." : "Salvar alterações"}
          </Button>
        </div>
      </form>
    </WideCard>
  );
}
