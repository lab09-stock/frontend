"use client";

import { useState } from "react";
import { Button } from "../components/Button";
import { Input } from "../components/Input";
import { Card } from "../components/Card";
import { Modal } from "../components/Modal";
import { Loading } from "../components/Loading";
import { Toast } from "../components/Toast";
import { ArrowRightIcon } from "../components/ArrowRightIcon";
import { PlusIcon } from "../components/PlusIcon";
import { CheckIcon } from "../components/CheckIcon";

// Página que mostra os componentes do design do StockFlow.
export default function Teste() {
  // Guarda se o modal está aberto (true) ou fechado (false).
  const [modalAberto, setModalAberto] = useState(false);
  const [toastAberto, setToastAberto] = useState(false);
  return (
    <main className="mx-auto flex max-w-sm flex-col gap-4 bg-gray-50 p-10">
      {/* Modal: só aparece quando modalAberto é true */}
      <Modal
        open={modalAberto}
        onClose={() => setModalAberto(false)}
        title="Excluir categoria"
        confirmLabel="Excluir"
        onConfirm={() => setModalAberto(false)}
      >
        Tem certeza que quer excluir a categoria Eletrônicos?
      </Modal>

      {/* Botão que abre o modal */}
      <Button variant="secondary" onClick={() => setModalAberto(true)}>
        Abrir modal
      </Button>
      {/* Toast: aparece no canto de cima e some sozinho em 4 segundos */}
      <Toast
        open={toastAberto}
        onClose={() => setToastAberto(false)}
        message="Produto salvo com sucesso!"
        type="success"
      />

      {/* Botão que mostra o toast */}
      <Button variant="secondary" onClick={() => setToastAberto(true)}>
        Mostrar toast
      </Button>
      {/* Loading com texto e sem texto */}
      <Card className="flex flex-col gap-6">
        <Loading text="Carregando produtos..." />
        <Loading />
      </Card>
      {/* Cards com os números da tela "Produtos" */}
      <Card>
        <p className="text-xs text-gray-600">Total em Catálogo</p>
        <p className="text-2xl font-semibold text-gray-900">6</p>
      </Card>
      <Card>
        <p className="text-xs text-gray-600">Estoque Baixo</p>
        <p className="text-2xl font-semibold text-red-700">2</p>
      </Card>
      <Card>
        <p className="text-xs text-gray-600">Produtos Zerados</p>
        <p className="text-2xl font-semibold text-red-700">1</p>
      </Card>

      {/* Card com os campos do formulário "Cadastrar produto" */}
      <Card className="flex flex-col gap-4">
        <Input
          label="Nome do produto"
          required
          placeholder="Ex: Teclado Mecânico Sem Fio K8"
        />
        <Input
          label="Código SKU"
          required
          placeholder="Ex: TEC-K8-001"
          error="O código SKU é obrigatório."
        />
        <Input label="Estoque mínimo" placeholder="0" />
      </Card>

      {/* Botões */}
      <Button variant="gradient" icon={<ArrowRightIcon />} className="w-full">
        Acessar Painel StockFlow
      </Button>

      <Button>
        <PlusIcon />
        Cadastrar produto
      </Button>
      <Button>
        <PlusIcon />
        Nova categoria
      </Button>
      <Button>
        <PlusIcon />
        Nova movimentação
      </Button>

      <Button>
        <CheckIcon />
        Salvar
      </Button>
      <Button>
        <CheckIcon />
        Confirmar movimentação
      </Button>

      <Button variant="secondary">Cancelar</Button>
    </main>
  );
}