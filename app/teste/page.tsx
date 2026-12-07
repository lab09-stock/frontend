import { Button } from "../components/Button";
import { Input } from "../components/Input";
import { ArrowRightIcon } from "../components/ArrowRightIcon";
import { PlusIcon } from "../components/PlusIcon";
import { CheckIcon } from "../components/CheckIcon";

// Página que mostra os componentes do design do StockFlow.
export default function Teste() {
  return (
    <main className="mx-auto flex max-w-sm flex-col gap-4 bg-white p-10">
      {/* Campos do formulário "Cadastrar produto" */}
      <Input
        label="Nome do produto"
        required
        placeholder="Ex: Teclado Mecânico Sem Fio K8"
      />

      {/* Campo com erro, como no "Código SKU" do design */}
      <Input
        label="Código SKU"
        required
        placeholder="Ex: TEC-K8-001"
        error="O código SKU é obrigatório."
      />

      {/* Campo sem asterisco */}
      <Input label="Estoque mínimo" placeholder="0" />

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