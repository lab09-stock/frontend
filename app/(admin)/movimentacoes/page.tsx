"use client";

import { useRouter } from "next/navigation";
import { LoadFeedback } from "@/src/components/LoadFeedback";
import { MovementsTable } from "@/src/components/MovementsTable";
import { Button } from "@/src/components/ui/Button";
import { PlusIcon } from "@/src/components/ui/PlusIcon";
import { WideCard } from "@/src/components/ui/WideCard";
import { useLoad } from "@/src/hooks/useLoad";
import { listMovements } from "@/src/services/movements";

export default function MovementsPage() {
  const router = useRouter();
  const { data: movements, error, reload } = useLoad(listMovements);

  return (
    <>
      <p className="text-xs">CONTROLE DE ESTOQUE</p>

      <div className="mb-6 flex flex-wrap items-center gap-2">
        <h1 className="text-3xl font-bold">Movimentações</h1>
        <Button
          className="ml-auto"
          icon={<PlusIcon />}
          onClick={() => router.push("/movimentacoes/new")}
        >
          Nova movimentação
        </Button>
      </div>

      {movements ? (
        <WideCard>
          {error && (
            <p role="alert" className="mb-3 text-sm text-red-600">
              {error}
            </p>
          )}
          <MovementsTable movements={movements} detailed />
        </WideCard>
      ) : (
        <LoadFeedback text="Carregando movimentações..." error={error} onRetry={reload} />
      )}
    </>
  );
}
