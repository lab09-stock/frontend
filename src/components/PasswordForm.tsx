"use client";

import { useLayoutEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { Button } from "./ui/Button";
import { Input } from "./ui/Input";
import { WideCard } from "./ui/WideCard";
import { getApiError } from "../lib/apiErrorHandler";
import { clearSession } from "../lib/session";
import { confirmPasswordChange, requestPasswordCode } from "../services/profile";

const EMPTY_FORM = { password: "", confirmation: "", code: "" };

type Errors = Partial<typeof EMPTY_FORM>;

export function PasswordForm() {
  const router = useRouter();
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState<Errors>({});
  const [codeSent, setCodeSent] = useState(false);
  const [saving, setSaving] = useState(false);

  function reset() {
    setForm(EMPTY_FORM);
    setErrors({});
    setCodeSent(false);
  }

  // O Next mantém a página em memória ao navegar: limpa as senhas ao sair
  useLayoutEffect(() => reset, []);

  const setField = (field: keyof Errors, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  // Executa a etapa; `badRequest` é o que um 400 da API significa nela
  async function run(action: () => Promise<void>, badRequest: Errors) {
    if (saving) return;
    setSaving(true);
    try {
      await action();
    } catch (error) {
      const { status, message } = getApiError(error);
      if (status === 400) setErrors(badRequest);
      else if (status === 429) toast.error("Aguarde um minuto para pedir um novo código.");
      else if (status === 503) toast.error("Não foi possível enviar o e-mail. Tente novamente.");
      else toast.error(message);
    } finally {
      setSaving(false);
    }
  }

  const sendCode = () =>
    run(
      async () => {
        await requestPasswordCode(form.password, form.confirmation);
        setCodeSent(true);
        toast.success("Código enviado para o seu e-mail");
      },
      { password: "A nova senha deve ser diferente da senha atual" },
    );

  const confirmCode = () =>
    run(
      async () => {
        await confirmPasswordChange(form.code);
        // A API encerrou todas as sessões
        clearSession();
        toast.success("Senha alterada. Entre com a nova senha.");
        router.replace("/login");
      },
      { code: "Código inválido ou expirado" },
    );

  // Mesmas regras da API
  function validate(): Errors {
    if (codeSent) {
      return /^\d{6}$/.test(form.code) ? {} : { code: "Informe os 6 números do código" };
    }
    if (form.password.length < 8) return { password: "Use pelo menos 8 caracteres" };
    // O limite é em bytes: letras com acento ocupam mais de um
    if (new TextEncoder().encode(form.password).length > 72) {
      return { password: "A senha é longa demais" };
    }
    if (form.password !== form.confirmation) {
      return { confirmation: "A confirmação não é igual à nova senha" };
    }
    return {};
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    if (codeSent) confirmCode();
    else sendCode();
  }

  return (
    <WideCard>
      <h2 className="mb-1 text-lg font-semibold">Trocar senha</h2>
      <p className="mb-6 text-sm text-gray-600">
        {codeSent
          ? "Digite o código de 6 números enviado para o seu e-mail. Ele vale por 10 minutos."
          : "Enviaremos um código para o seu e-mail. Ao concluir, será preciso entrar novamente."}
      </p>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        {codeSent ? (
          <Input
            key="code"
            label="Código"
            required
            autoFocus
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            disabled={saving}
            value={form.code}
            error={errors.code}
            onChange={(e) => setField("code", e.target.value.replace(/\D/g, ""))}
          />
        ) : (
          <>
            <Input
              label="Nova senha"
              type="password"
              required
              autoComplete="new-password"
              disabled={saving}
              value={form.password}
              error={errors.password}
              onChange={(e) => setField("password", e.target.value)}
            />
            <Input
              label="Confirmar nova senha"
              type="password"
              required
              autoComplete="new-password"
              disabled={saving}
              value={form.confirmation}
              error={errors.confirmation}
              onChange={(e) => setField("confirmation", e.target.value)}
            />
          </>
        )}

        <div className="flex flex-wrap gap-3">
          <Button type="submit" disabled={saving}>
            {saving ? "Aguarde..." : codeSent ? "Confirmar nova senha" : "Enviar código"}
          </Button>
          {codeSent && (
            <>
              <Button variant="secondary" disabled={saving} onClick={sendCode}>
                Reenviar código
              </Button>
              <Button variant="secondary" disabled={saving} onClick={reset}>
                Cancelar
              </Button>
            </>
          )}
        </div>
      </form>
    </WideCard>
  );
}
