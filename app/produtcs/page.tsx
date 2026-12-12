"use client";

import { useMemo, useState } from "react";
import { Search, Monitor } from "lucide-react";

import Header from "@/src/components/Header";
import Sidebar from "@/src/components/Sidebar";
import { Badge } from "@/src/components/ui/Badge";
import { Card } from "@/src/components/ui/Card";
import { Button } from "@/src/components/ui/Button";
import { Input } from "@/src/components/ui/Input";
import { Select } from "@/src/components/ui/Select";
import { WideCard } from "@/src/components/ui/WideCard";
import { PlusIcon } from "@/src/components/ui/PlusIcon";

import { BoxIcon } from "@/src/components/icons/BoxIcon";
import { AlertIcon } from "@/src/components/icons/Alert";
import { DangerIcon } from "@/src/components/icons/DangerIcon";

import { ProductTableHeader } from "@/src/components/ProductTableHeader";
import { ProductTableRow } from "@/src/components/ProductTableRow";

import type { Product } from "@/src/types/product";

export default function Product() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");

  const products: Product[] = [
    {
      id: 1,
      icon: <Monitor size={21} />,
      name: 'Monitor Dell UltraSharp 27"',
      sku: "MON-DEL-27",
      category: "Eletrônicos",
      categoryValue: "electronics",
      quantity: 24,
      minimumStock: 10,
      status: "normal",
    },
  ];

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();

    return products.filter((product) => {
      const normalizedName = product.name
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();

      const normalizedSku = product.sku.toLowerCase();

      const matchesSearch =
        normalizedName.includes(normalizedSearch) ||
        normalizedSku.includes(normalizedSearch);

      const matchesCategory =
        category === "all" || product.categoryValue === category;

      const matchesStatus = status === "all" || product.status === status;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [products, search, category, status]);

  const statusMap = {
    normal: "normal",
    "estoq.baixo": "low",
    zerado: "zero",
  } as const;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="flex">
        <Sidebar />

        <main className="flex-1 p-8">
          <h3 className="text-xs">CATÁLOGO DE PRODUTOS</h3>

          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-bold">Produtos</h1>

            <Badge
              className="bg-gray-200 text-black"
              text={`${filteredProducts.length} itens`}
            />

            <div className="ml-auto">
              <Button variant="primary" icon={<PlusIcon />}>
                Cadastrar Produto
              </Button>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-4">
            <Card iconRight={<BoxIcon />} number={6}>
              <p>Total em Catálogo</p>
            </Card>

            <Card iconRight={<AlertIcon />} number={6}>
              <p>Estoque baixo</p>
            </Card>

            <Card iconRight={<DangerIcon />} number={6}>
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
                    value={category}
                    onChange={(event) => setCategory(event.target.value)}
                    options={[
                      { label: "Todas as categorias", value: "all" },
                      { label: "Eletrônicos", value: "electronics" },
                      { label: "Informática", value: "computers" },
                      { label: "Acessórios", value: "accessories" },
                    ]}
                  />
                </div>

                <div className="w-44">
                  <Select
                    value={status}
                    onChange={(event) => setStatus(event.target.value)}
                    options={[
                      { label: "Status: Todos", value: "all" },
                      { label: "Normal", value: "normal" },
                      { label: "Estoque baixo", value: "estoq.baixo" },
                      { label: "Zerado", value: "zerado" },
                    ]}
                  />
                </div>
              </div>
            </WideCard>

            <div className="mt-6 overflow-x-auto rounded-xl border border-gray-100 bg-white shadow-sm">
              <table className="w-full min-w-[1100px] border-collapse">
                <ProductTableHeader />

                <tbody>
                  {filteredProducts.length > 0 ? (
                    filteredProducts.map((product) => (
                      <ProductTableRow
                        key={product.id}
                        icon={product.icon}
                        name={product.name}
                        sku={product.sku}
                        category={product.category}
                        quantity={product.quantity}
                        minimumStock={product.minimumStock}
                        status={statusMap[product.status]}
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
        </main>
      </div>
    </div>
  );
}
