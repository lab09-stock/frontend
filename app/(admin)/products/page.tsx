"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { Package, Search } from "lucide-react";

import { Badge } from "@/src/components/ui/Badge";
import { Card } from "@/src/components/ui/Card";
import { Button } from "@/src/components/ui/Button";
import { Input } from "@/src/components/ui/Input";
import { Loading } from "@/src/components/ui/Loading";
import { Modal } from "@/src/components/ui/Modal";
import { Select } from "@/src/components/ui/Select";
import { WideCard } from "@/src/components/ui/WideCard";
import { PlusIcon } from "@/src/components/ui/PlusIcon";

import { BoxIcon } from "@/src/components/icons/BoxIcon";
import { AlertIcon } from "@/src/components/icons/Alert";
import { DangerIcon } from "@/src/components/icons/DangerIcon";

import { ProductTableHeader } from "@/src/components/ProductTableHeader";
import { ProductTableRow } from "@/src/components/ProductTableRow";

import { formatCurrency } from "@/src/lib/format";
import { listProducts, setProductActive } from "@/src/services/products";
import { getStockErrorMessage } from "@/src/services/stockApi";
import type { Product } from "@/src/types/product";

type Dialog = { type: "view" | "status"; product: Product };

const statusByLevel = {
  NORMAL: "normal",
  LOW: "low",
  OUT_OF_STOCK: "zero",
} as const;

const rowStatus = (product: Product) =>
  product.active ? statusByLevel[product.stockLevel] : "inactive";

// Busca sem diferenciar acentos e maiúsculas
const normalize = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

export default function ProductsPage() {
  const router = useRouter();

  const [products, setProducts] = useState<Product[] | null>(null);
  const [loadError, setLoadError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  const [dialog, setDialog] = useState<Dialog | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(
    () =>
      listProducts()
        .then((data) => {
          setProducts(data);
          setLoadError("");
        })
        .catch((error) => setLoadError(getStockErrorMessage(error))),
    [],
  );

  useEffect(() => {
    load();
  }, [load]);

  async function toggleActive(product: Product) {
    setSaving(true);
    try {
      await setProductActive(product.id, !product.active);
      toast.success(product.active ? "Produto desativado" : "Produto reativado");
      setDialog(null);
      await load();
    } catch (error) {
      toast.error(getStockErrorMessage(error));
    } finally {
      setSaving(false);
    }
  }

  if (!products) {
    if (!loadError) return <Loading text="Carregando produtos..." />;

    return (
      <div role="alert" className="flex flex-col items-start gap-3">
        <p className="text-sm text-red-600">{loadError}</p>
        <Button onClick={load}>Tentar novamente</Button>
      </div>
    );
  }

  // Os contadores consideram só os produtos ativos
  const active = products.filter((product) => product.active);

  const categories = [
    ...new Map(products.map((p) => [p.category.id, p.category.name])),
  ];

  const filteredProducts = products.filter((product) => {
    const term = normalize(search);

    const matchesSearch =
      normalize(product.name).includes(term) ||
      normalize(product.sku).includes(term);

    const matchesCategory =
      category === "all" || product.category.id === category;

    // "Todos" mostra os ativos; desativados só quando pedidos
    const matchesStatus =
      status === "all" ? product.active : rowStatus(product) === status;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  return (
    <>
      <h3 className="text-xs">CATÁLOGO DE PRODUTOS</h3>

      <div className="flex items-center gap-2">
        <h1 className="text-3xl font-bold">Produtos</h1>

        <Badge
          className="bg-gray-200 text-black"
          text={`${filteredProducts.length} itens`}
        />

        <div className="ml-auto">
          <Button
            icon={<PlusIcon />}
            onClick={() => router.push("/products/new")}
          >
            Cadastrar Produto
          </Button>
        </div>
      </div>

      {loadError && (
        <p role="alert" className="mt-3 text-sm text-red-600">
          {loadError}
        </p>
      )}

      <div className="mt-6 grid grid-cols-3 gap-4">
        <Card iconRight={<BoxIcon />} number={active.length}>
          <p>Total em Catálogo</p>
        </Card>

        <Card
          iconRight={<AlertIcon />}
          number={active.filter((p) => p.stockLevel === "LOW").length}
        >
          <p>Estoque baixo</p>
        </Card>

        <Card
          iconRight={<DangerIcon />}
          number={active.filter((p) => p.stockLevel === "OUT_OF_STOCK").length}
        >
          <p>Produtos zerados</p>
        </Card>
      </div>

      <div className="mt-6">
        <WideCard>
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <Input
                icon={<Search size={16} />}
                placeholder="Pesquisar por nome ou código SKU"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>

            <div className="w-52">
              <Select
                aria-label="Categoria"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                options={[
                  { label: "Todas as categorias", value: "all" },
                  ...categories.map(([value, label]) => ({ label, value })),
                ]}
              />
            </div>

            <div className="w-44">
              <Select
                aria-label="Status"
                value={status}
                onChange={(event) => setStatus(event.target.value)}
                options={[
                  { label: "Status: Todos", value: "all" },
                  { label: "Normal", value: "normal" },
                  { label: "Estoque baixo", value: "low" },
                  { label: "Zerado", value: "zero" },
                  { label: "Desativados", value: "inactive" },
                ]}
              />
            </div>
          </div>
        </WideCard>

        <div className="mt-6 overflow-x-auto rounded-xl border border-gray-100 bg-white shadow-sm">
          <table className="w-full min-w-[900px] border-collapse">
            <ProductTableHeader />

            <tbody>
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <ProductTableRow
                    key={product.id}
                    icon={<Package size={21} />}
                    name={product.name}
                    sku={product.sku}
                    category={product.category.name}
                    quantity={product.stock}
                    minimumStock={product.minStock}
                    status={rowStatus(product)}
                    onView={() => setDialog({ type: "view", product })}
                    // A API só edita produto ativo
                    onEdit={
                      product.active
                        ? () => router.push(`/products/${product.id}/edit`)
                        : undefined
                    }
                    onDeactivate={() => setDialog({ type: "status", product })}
                  />
                ))
              ) : (
                <tr>
                  <td
                    colSpan={7}
                    className="px-5 py-10 text-center text-sm text-gray-500"
                  >
                    Nenhum produto encontrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {dialog?.type === "view" && (
        <Modal
          open
          title={dialog.product.name}
          confirmLabel="Fechar"
          onClose={() => setDialog(null)}
          onConfirm={() => setDialog(null)}
        >
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
            <dt>SKU</dt>
            <dd>{dialog.product.sku}</dd>
            <dt>Categoria</dt>
            <dd>{dialog.product.category.name}</dd>
            <dt>Preço</dt>
            <dd>{formatCurrency(dialog.product.price)}</dd>
            <dt>Estoque</dt>
            <dd>
              {dialog.product.stock} (mínimo {dialog.product.minStock})
            </dd>
            <dt>Descrição</dt>
            <dd className="break-words">
              {dialog.product.description || "Sem descrição"}
            </dd>
          </dl>
        </Modal>
      )}

      {dialog?.type === "status" && (
        <Modal
          open
          title={
            dialog.product.active ? "Desativar produto" : "Reativar produto"
          }
          confirmLabel={dialog.product.active ? "Desativar" : "Reativar"}
          loading={saving}
          onClose={() => setDialog(null)}
          onConfirm={() => toggleActive(dialog.product)}
        >
          Tem certeza que quer{" "}
          {dialog.product.active ? "desativar" : "reativar"} o produto{" "}
          <strong>{dialog.product.name}</strong>?
        </Modal>
      )}
    </>
  );
}
