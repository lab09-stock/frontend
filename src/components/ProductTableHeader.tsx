export function ProductTableHeader() {
  return (
    <thead>
      <tr className="bg-gray-100 text-xs font-semibold uppercase tracking-wide text-gray-600">
        <th className="w-[29%] rounded-tl-xl px-5 py-3.5 text-left">
          Nome do produto
        </th>

        <th className="w-[10%] px-3 py-3.5 text-left">Código SKU</th>

        <th className="w-[13%] px-3 py-3.5 text-left">Categoria</th>

        <th className="w-[10%] px-3 py-3.5 text-center">Quantidade</th>

        <th className="w-[10%] px-3 py-3.5 text-center">Estoque mínimo</th>

        <th className="w-[14%] px-3 py-3.5 text-left">Status</th>

        <th className="w-[14%] rounded-tr-xl px-5 py-3.5 text-center">Ações</th>
      </tr>
    </thead>
  );
}
