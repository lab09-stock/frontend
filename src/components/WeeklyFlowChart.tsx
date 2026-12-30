import { TrendingUp } from "lucide-react";
import { WideCard } from "./ui/WideCard";
import { formatNumber, formatTime } from "../lib/format";
import type { DailyFlow } from "../types/dashboard";

type WeeklyFlowChartProps = {
  data: DailyFlow[];
  updatedAt: string;
};

const series = [
  { key: "in", label: "Entradas", color: "bg-blue-600" },
  { key: "out", label: "Saídas", color: "bg-[#bc4c00]" },
] as const;

const TICK_COUNT = 4;

export function WeeklyFlowChart({ data, updatedAt }: WeeklyFlowChartProps) {
  const highest = Math.max(...data.flatMap((item) => [item.in, item.out]));
  const step = Math.max(Math.ceil(highest / TICK_COUNT / 10) * 10, 10);
  const max = step * TICK_COUNT;
  const ticks = Array.from({ length: TICK_COUNT + 1 }, (_, i) => max - i * step);
  const balance = data.reduce((total, item) => total + item.in - item.out, 0);

  return (
    <WideCard className="flex flex-col justify-between gap-8">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">
            Entradas e saídas dos últimos sete dias
          </h2>
          <p className="text-sm text-gray-600">
            Volume diário de unidades movimentadas (Seg – Dom)
          </p>
        </div>

        <ul className="flex gap-4 pt-2 text-xs text-gray-700">
          {series.map(({ key, label, color }) => (
            <li key={key} className="flex items-center gap-1.5">
              <span className={`size-2.5 rounded-full ${color}`} />
              {label}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex gap-2 text-[10px] text-gray-600">
        <div className="flex h-36 w-6 flex-col justify-between text-right">
          {ticks.map((tick) => (
            <span key={tick} className="h-0 -translate-y-2">
              {tick}
            </span>
          ))}
        </div>

        <div className="flex-1">
          <div className="relative h-36">
            <div className="absolute inset-0 flex flex-col justify-between">
              {ticks.map((tick) => (
                <div key={tick} className="border-t border-dashed border-gray-100" />
              ))}
            </div>

            <div className="relative flex h-full">
              {data.map((item) => (
                <div
                  key={item.day}
                  tabIndex={0}
                  aria-label={`${item.day}: ${item.in} entradas, ${item.out} saídas`}
                  className="group relative flex flex-1 items-end justify-center gap-1 rounded hover:bg-gray-50 focus-visible:bg-gray-50"
                >
                  {series.map(({ key, color }) => (
                    <div
                      key={key}
                      className={`w-3.5 rounded-t ${color}`}
                      style={{ height: `${(item[key] / max) * 100}%` }}
                    />
                  ))}

                  <div className="pointer-events-none absolute bottom-full z-10 hidden rounded-lg border border-gray-100 bg-white px-3 py-2 text-xs whitespace-nowrap shadow-lg group-hover:block group-focus-visible:block">
                    {series.map(({ key, label }) => (
                      <p key={key}>
                        {label}: <strong>{item[key]}</strong>
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-2 flex">
            {data.map((item) => (
              <span key={item.day} className="flex-1 text-center">
                {item.day}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-gray-100 px-4 py-2 text-sm text-gray-600">
        <p className="flex items-center gap-2">
          <TrendingUp size={16} className="text-blue-700" />
          Saldo líquido da semana:
          <strong className="text-gray-900">
            {balance > 0 && "+"}
            {formatNumber(balance)} unidades
          </strong>
        </p>
        <p className="text-xs">Atualizado hoje, {formatTime(updatedAt)}</p>
      </div>
    </WideCard>
  );
}
