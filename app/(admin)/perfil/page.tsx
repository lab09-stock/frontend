"use client";

import { LoadFeedback } from "@/src/components/LoadFeedback";
import { PasswordForm } from "@/src/components/PasswordForm";
import { ProfileForm } from "@/src/components/ProfileForm";
import { useLoad } from "@/src/hooks/useLoad";
import { getMe } from "@/src/services/me";

export default function ProfilePage() {
  const { data: user, error, reload } = useLoad(getMe);

  return (
    <>
      <p className="text-xs">MINHA CONTA</p>
      <h1 className="mb-6 text-3xl font-bold">Meu perfil</h1>

      {user ? (
        <div className="grid items-start gap-6 lg:grid-cols-2">
          {/* A key recria o formulário quando chegam dados novos */}
          <ProfileForm key={`${user.name}|${user.email}`} user={user} onSaved={reload} />
          <PasswordForm />
        </div>
      ) : (
        <LoadFeedback text="Carregando perfil..." error={error} onRetry={reload} />
      )}
    </>
  );
}
