import { Button } from "../components/Button";
import { ArrowRightIcon } from "../components/ArrowRightIcon"
import { PlusIcon } from "../components/PlusIcon";
import { CheckIcon } from "../components/CheckIcon";

// Example usage of the Button component in a test page
export default function TestPage() {
    return (
        <main className="mx-auto flex max-w-sm flex-col gap-4 bg-white p-10">
            <Button variant= "primary" icon={<ArrowRightIcon />} className="w-full">
                Acessar Painel StockFlow
            </Button>
        
        <Button> {<PlusIcon />} Cadastrar produtos </Button>
         <Button> {<PlusIcon />} Nova categoria</Button>
        <Button> {<PlusIcon />} Nova movimentação</Button>
        <Button>    Salvar</Button>
        <Button> {<CheckIcon />} Confirmar movimentação</Button>
        <Button variant="secondary"> {<ArrowRightIcon />} Cancelar</Button>

        </main>
    );
}
        