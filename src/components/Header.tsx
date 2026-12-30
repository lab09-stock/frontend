"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { LogOut } from "lucide-react";
import { getApiError } from "@/src/lib/apiErrorHandler";
import { executeLogout } from "@/src/services/logout";
import { getMe, roleLabels, type User } from "@/src/services/me";
import { PROFILE_UPDATED_EVENT } from "@/src/services/profile";

const initials = (name: string) =>
  name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

export default function Header() {
  const [user, setUser] = useState<User | null>(null);
  const [leaving, setLeaving] = useState(false);
  const router = useRouter();

  useEffect(() => {
    let active = true;

    const loadUser = () =>
      getMe()
        .then((data) => {
          if (active) setUser(data);
        })
        .catch((error) => {
          // Sessão encerrada (401) já é tratada em withAuth
          if (active) toast.error(getApiError(error).message);
        });

    loadUser();
    window.addEventListener(PROFILE_UPDATED_EVENT, loadUser);

    // Limpa ao sair, para não mostrar o usuário anterior ao próximo
    return () => {
      active = false;
      window.removeEventListener(PROFILE_UPDATED_EVENT, loadUser);
      setUser(null);
    };
  }, []);

  async function handleLogout() {
    setLeaving(true);
    await executeLogout();
    router.replace("/login");
    setLeaving(false);
  }

  return (
    <header className="flex h-16 items-center justify-end gap-4 border-b border-gray-200 bg-white px-6 text-black">
      {user && (
        <Link
          href="/perfil"
          title="Meu perfil"
          className="flex items-center gap-3 rounded-lg px-2 py-1 transition-colors hover:bg-gray-100"
        >
          <div className="text-right leading-tight">
            <p className="text-sm font-medium">{user.name}</p>
            <p className="text-xs">{roleLabels[user.role] ?? user.role}</p>
          </div>
          <div className="flex size-9 items-center justify-center rounded-full bg-blue-100 text-xs font-medium text-blue-700">
            {initials(user.name)}
          </div>
        </Link>
      )}
      <button
        type="button"
        onClick={handleLogout}
        disabled={leaving}
        className="flex items-center gap-1.5 text-sm text-gray-600 transition-colors hover:text-red-600 disabled:opacity-50"
      >
        <LogOut size={16} />
        Sair
      </button>
    </header>
  );
}
