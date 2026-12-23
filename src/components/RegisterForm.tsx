"use client";

import { useLayoutEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import {
  User,
  Mail,
  IdCard,
  Phone,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Loader2,
  CircleAlert,
  type LucideIcon,
} from "lucide-react";
import { getApiError } from "../lib/apiErrorHandler";
import { ExecuteRegister, type RegisterCredentials } from "../services/register";

const EMPTY_FORM: RegisterCredentials = {
  name: "",
  email: "",
  cpf: "",
  phone: "",
  password: "",
};

interface Field {
  name: keyof RegisterCredentials;
  label: string;
  placeholder: string;
  autoComplete: string;
  icon: LucideIcon;
  type?: "text" | "email" | "tel" | "password";
  // A API só aceita números em CPF e telefone
  digits?: number;
}

const FIELDS: Field[] = [
  { name: "name", label: "Nome completo", placeholder: "Maria Silva", autoComplete: "name", icon: User },
  { name: "email", label: "E-mail Corporativo", placeholder: "contato@stockflow.com.br", autoComplete: "email", icon: Mail, type: "email" },
  { name: "cpf", label: "CPF", placeholder: "Somente números", autoComplete: "off", icon: IdCard, digits: 11 },
  { name: "phone", label: "Telefone", placeholder: "DDD + número", autoComplete: "tel-national", icon: Phone, type: "tel", digits: 11 },
  { name: "password", label: "Senha", placeholder: "••••••••", autoComplete: "new-password", icon: Lock, type: "password" },
];

// Mesmas regras do backend (UserRequest)
function validateForm(data: RegisterCredentials): string | null {
  if (!data.name) return "Informe o seu nome.";
  if (data.name.length > 100) return "O nome deve ter no máximo 100 caracteres.";

  if (!data.email) return "Informe o seu e-mail corporativo.";
  if (data.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return "Digite um endereço de e-mail válido.";
  }

  if (!/^\d{11}$/.test(data.cpf)) return "O CPF deve ter 11 números.";
  if (!/^\d{10,11}$/.test(data.phone)) {
    return "O telefone deve ter 10 ou 11 números, com DDD.";
  }

  if (data.password.length < 8 || data.password.length > 72) {
    return "A senha deve ter entre 8 e 72 caracteres.";
  }

  return null;
}

export default function RegisterForm() {
  const router = useRouter();

  const [form, setForm] = useState(EMPTY_FORM);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // O Next mantém a página em memória ao navegar: limpa senha e CPF ao sair
  useLayoutEffect(() => {
    return () => {
      setForm(EMPTY_FORM);
      setShowPassword(false);
      setErrorMessage(null);
    };
  }, []);

  const handleChange = ({ name, digits }: Field, value: string) => {
    const newValue = digits ? value.replace(/\D/g, "").slice(0, digits) : value;
    setForm((prev) => ({ ...prev, [name]: newValue }));
    if (errorMessage) setErrorMessage(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    const registerData = {
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
    };

    const validationError = validateForm(registerData);
    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    setIsLoading(true);

    try {
      await ExecuteRegister(registerData);
      toast.success("Conta criada com sucesso! Faça login para continuar.");
      router.push("/login");
    } catch (error) {
      const apiError = getApiError(error);

      // No cadastro, a API documenta 409 como e-mail já cadastrado
      toast.error(
        apiError.status === 409
          ? "Este e-mail já está cadastrado."
          : apiError.message,
      );

      // Detalhes para debug, sem originalError: ele contém os dados enviados
      console.error("Erro ao criar conta:", {
        type: apiError.type,
        status: apiError.status,
        code: apiError.code,
        source: apiError.source,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {/* Feedback de Erro */}
      {errorMessage && (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm"
        >
          <CircleAlert className="w-4 h-4 mt-0.5 shrink-0 text-red-600" />
          <span>{errorMessage}</span>
        </div>
      )}

      {FIELDS.map((field) => {
        const Icon = field.icon;
        const isPassword = field.type === "password";
        // Prefixo evita conflito com os ids do login, que pode seguir no DOM
        const inputId = `register-${field.name}`;

        return (
          <div key={field.name}>
            <label
              htmlFor={inputId}
              className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2"
            >
              {field.label}
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Icon className="w-4 h-4" />
              </div>
              <input
                id={inputId}
                name={field.name}
                type={isPassword && showPassword ? "text" : (field.type ?? "text")}
                inputMode={field.digits ? "numeric" : undefined}
                autoComplete={field.autoComplete}
                disabled={isLoading}
                value={form[field.name]}
                onChange={(e) => handleChange(field, e.target.value)}
                placeholder={field.placeholder}
                className={`w-full pl-10 ${isPassword ? "pr-10" : "pr-4"} py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white disabled:opacity-60 disabled:cursor-not-allowed transition-all`}
              />
              {isPassword && (
                <button
                  type="button"
                  disabled={isLoading}
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 disabled:opacity-50"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              )}
            </div>
          </div>
        );
      })}

      {/* Botão Submeter com Estado de Loading */}
      <button
        type="submit"
        disabled={isLoading}
        className="w-full py-3.5 px-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 disabled:cursor-not-allowed text-white font-semibold text-sm rounded-xl shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/40 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Criando conta...</span>
          </>
        ) : (
          <>
            <span>Criar conta</span>
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </button>
    </form>
  );
}
