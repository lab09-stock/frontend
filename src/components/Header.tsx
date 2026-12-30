"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { getApiError } from "@/src/lib/apiErrorHandler";
import { clearSession } from "@/src/lib/session";
import { getMe, type User } from "@/src/services/me";
import { ExecuteLogout } from "../services/logout";
import { Button } from "@/src/components/ui/Button";
import { LogOut } from "lucide-react";

const roleLabels: Record<string, string> = {
  MANAGER: "Gerente",
  OPERATOR: "Operador",
};

const initials = (name: string) =>
  name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

export default function Header() {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  useEffect(() => {
    let active = true;

    getMe()
      .then((data) => {
        if (active) setUser(data);
      })
      .catch((error) => {
        if (!active) return;

        const apiError = getApiError(error);
        toast.error(apiError.message);

        // Token inválido ou expirado: volta para o login
        if (apiError.status === 401) {
          clearSession();
          router.push("/login");
        }
      });

    // Limpa ao sair, para não mostrar o usuário anterior ao próximo
    return () => {
      active = false;
      setUser(null);
    };
  }, [router]);

  async function handleLogout() {
    try {
      await ExecuteLogout();
    } catch {
      console.error("Sessao nao encerrada");
    } finally {
      clearSession();
      toast.success("Voce saiu do Sistema");
      router.push("/login");
    }
  }

  return (
    <header className="flex h-16 items-center justify-end border-b border-gray-200 bg-white px-6 text-black">
      {user && (
        <div className="flex items-center gap-3">
          <div className="text-right leading-tight">
            <p className="text-sm font-medium">{user.name}</p>
            <p className="text-xs">{roleLabels[user.role] ?? user.role}</p>
          </div>
          <div className="flex size-9 items-center justify-center rounded-full bg-blue-100 text-xs font-medium text-blue-700">
            {initials(user.name)}
          </div>
        </div>
      )}
      <Button
        variant="primary"
        className="ml-4 px-5 py-2.5"
        onClick={handleLogout}
        icon={<LogOut size={24} />}
      >
        Sair do Sistema
      </Button>
    </header>
  );
}
