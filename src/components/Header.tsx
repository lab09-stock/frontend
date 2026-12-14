"use client";
import { useEffect, useState } from "react";
import { me, type User } from "@/src/api/auth";

const initials = (name: string) =>
  name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

export default function Header() {
  const [user, setUser] = useState<User | null>(null);
  useEffect(() => {
    let active = true;
    // Em caso de sessão inválida, o client HTTP já redireciona para o login.
    me()
      .then((data) => active && setUser(data))
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);
  return (
    <header className="flex h-16 items-center justify-end border-b border-gray-200 bg-white px-6 text-black">
      {user && (
        <div className="flex items-center gap-3">
          <div className="text-right leading-tight">
            <p className="text-sm font-medium">{user.name}</p>
            <p className="text-xs">{user.role}</p>
          </div>
          {user.avatarUrl ? (
            <img
              src={user.avatarUrl}
              alt={user.name}
              className="size-9 rounded-full object-cover"
            />
          ) : (
            <div className="flex size-9 items-center justify-center rounded-full bg-blue-100 text-xs font-medium text-blue-700">
              {initials(user.name)}
            </div>
          )}
        </div>
      )}
    </header>
  );
}
