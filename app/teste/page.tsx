import { Button } from "../components/Button";
import { Input } from "../components/Input";
import { Card } from "../components/Card";
import { ArrowRightIcon } from "../components/ArrowRightIcon";
import { PlusIcon } from "../components/PlusIcon";
import { CheckIcon } from "../components/CheckIcon";

// Página que mostra os componentes do design do StockFlow.
export default function Teste() {
  return (
    <main className="mx-auto flex max-w-sm flex-col gap-4 bg-gray-50 p-10">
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