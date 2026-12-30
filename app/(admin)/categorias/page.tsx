"use client";

import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import { CategoryFormModal } from "@/src/components/CategoryFormModal";
import { CategoryTable } from "@/src/components/CategoryTable";
import { Badge } from "@/src/components/ui/Badge";
import { Button } from "@/src/components/ui/Button";
import { Loading } from "@/src/components/ui/Loading";
import { Modal } from "@/src/components/ui/Modal";
import { PlusIcon } from "@/src/components/ui/PlusIcon";
import { WideCard } from "@/src/components/ui/WideCard";
import { categoryService } from "@/src/services/categories";
import { listProducts } from "@/src/services/products";
import { getStockErrorMessage } from "@/src/services/stockApi";
import type { Category, CategoryInput } from "@/src/types/category";

type Dialog =
  | { type: "form"; category?: Category }
  | { type: "delete"; category: Category };

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [dialog, setDialog] = useState<Dialog | null>(null);
  const [saving, setSaving] = useState(false);
  // Trava imediata: o estado só muda no próximo render e deixaria passar envio duplo
  const savingRef = useRef(false);

  useEffect(() => {
    let active = true;

    categoryService
      .list()
      .then((data) => {
        if (active) setCategories(data);
      })
      .catch((error) => {
        if (active) setLoadError(getStockErrorMessage(error));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    // O Next mantém a página em memória: volta ao estado inicial ao sair ou recarregar
    return () => {
      active = false;
      setLoading(true);
      setLoadError("");
      setDialog(null);
    };
  }, [reloadKey]);

  const openCreate = () => setDialog({ type: "form" });
  const closeDialog = () => setDialog(null);

  // Executa a ação do modal aberto: só fecha se der certo (false = recusada)
  async function runAction(action: () => Promise<void | false>, successMessage: string) {
    if (savingRef.current) return;
    savingRef.current = true;
    setSaving(true);

    try {
      if ((await action()) === false) return;
      toast.success(successMessage);
      closeDialog();
    } catch (error) {
      toast.error(getStockErrorMessage(error));
    } finally {
      savingRef.current = false;
      setSaving(false);
    }
  }

  // A API responde só "erro interno" para nome repetido: confere antes de enviar
  function isNameTaken(name: string, ignoredId?: string) {
    const taken = categories.some(
      (item) => item.id !== ignoredId && item.name.toLowerCase() === name.toLowerCase(),
    );
    if (taken) toast.error("Já existe uma categoria com este nome");
    return taken;
  }

  function handleCreate(data: CategoryInput) {
    if (isNameTaken(data.name)) return;

    runAction(async () => {
      const created = await categoryService.create(data);
      setCategories((prev) => [...prev, created]);
    }, "Categoria cadastrada com sucesso");
  }

  function handleUpdate({ id, name }: Category, data: CategoryInput) {
    // A API recusa salvar com o mesmo nome
    if (data.name === name) return closeDialog();
    if (isNameTaken(data.name, id)) return;

    runAction(async () => {
      const updated = await categoryService.update(id, data);
      setCategories((prev) => prev.map((item) => (item.id === id ? updated : item)));
    }, "Categoria atualizada com sucesso");
  }

  const handleDelete = (id: string) =>
    runAction(async () => {
      // Mesma situação: a API não diz o motivo da recusa
      const products = await listProducts();
      if (products.some((product) => product.category.id === id)) {
        toast.error("Não é possível excluir uma categoria que possui produtos");
        return false;
      }
      await categoryService.remove(id);
      setCategories((prev) => prev.filter((item) => item.id !== id));
    }, "Categoria excluída com sucesso");

  function renderContent() {
    if (loading) {
      return (
        <WideCard>
          <Loading text="Carregando categorias..." />
        </WideCard>
      );
    }

    if (loadError) {
      return (
        <WideCard className="flex flex-col items-center gap-4 text-center">
          <p role="alert" className="text-sm text-red-600">
            {loadError}
          </p>
          <Button variant="secondary" onClick={() => setReloadKey((key) => key + 1)}>
            Tentar novamente
          </Button>
        </WideCard>
      );
    }

    if (categories.length === 0) {
      return (
        <WideCard className="flex flex-col items-center gap-4 text-center">
          <p className="text-sm text-gray-500">Nenhuma categoria cadastrada.</p>
          <Button variant="secondary" onClick={openCreate}>
            Cadastrar a primeira categoria
          </Button>
        </WideCard>
      );
    }

    return (
      <CategoryTable
        categories={categories}
        onEdit={(category) => setDialog({ type: "form", category })}
        onDelete={(category) => setDialog({ type: "delete", category })}
      />
    );
  }

  const isReady = !loading && !loadError;

  return (
    <>
      <p className="text-xs">CATÁLOGO DE PRODUTOS</p>

      <div className="mb-6 flex flex-wrap items-center gap-2">
        <h1 className="text-3xl font-bold">Categorias</h1>
        {isReady && (
          <Badge className="bg-gray-200 text-black" text={`${categories.length} itens`} />
        )}
        <Button
          className="ml-auto"
          icon={<PlusIcon />}
          disabled={!isReady}
          onClick={openCreate}
        >
          Nova categoria
        </Button>
      </div>

      {renderContent()}

      {dialog?.type === "form" && (
        <CategoryFormModal
          category={dialog.category}
          saving={saving}
          onClose={closeDialog}
          onSave={(data) =>
            dialog.category ? handleUpdate(dialog.category, data) : handleCreate(data)
          }
        />
      )}

      {dialog?.type === "delete" && (
        <Modal
          open
          loading={saving}
          onClose={closeDialog}
          title="Excluir categoria"
          confirmLabel={saving ? "Excluindo..." : "Excluir"}
          onConfirm={() => handleDelete(dialog.category.id)}
        >
          Tem certeza que quer excluir a categoria <strong>{dialog.category.name}</strong>?
        </Modal>
      )}
    </>
  );
}
