"use client";

import { useCallback, useEffect, useState } from "react";
import { getStockErrorMessage } from "../services/stockApi";

/** Busca os dados ao abrir a tela. `fetcher` precisa ser uma função estável. */
export function useLoad<T>(fetcher: () => Promise<T>) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState("");

  const reload = useCallback(
    () =>
      fetcher()
        .then((result) => {
          setData(result);
          setError("");
        })
        .catch((reason) => setError(getStockErrorMessage(reason))),
    [fetcher],
  );

  useEffect(() => {
    reload();
  }, [reload]);

  return { data, error, reload };
}
