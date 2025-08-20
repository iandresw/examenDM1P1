import React, { ReactNode, useContext, useState } from "react";
import { contextBanco, Transaccion } from "../context/ContextBanco";

interface Props {
  children: ReactNode;
}

export default function ProviderBanco({ children }: Props) {
  const [saldo, setSaldo] = useState(10000);
  const [transacciones, setTransacciones] = useState<Transaccion[]>([]);

  function depositar() {
    setSaldo(prev => prev + 500);
    setTransacciones(prev => [
      ...prev,
      { id: Date.now(), tipo: "Depósito", monto: 500 }
    ]);
  }

  function transferir(monto: number, destinatario: string) {
    if (monto > saldo) {
      throw new Error("No cuenta con saldo suficiente");
    }
    setSaldo(prev => prev - monto);
    setTransacciones(prev => [
      ...prev,
      { id: Date.now(), tipo: `Transferencia a ${destinatario}`, monto }
    ]);
  }

  return (
    <contextBanco.Provider value={{ saldo, transacciones, depositar, transferir }}>
      {children}
    </contextBanco.Provider>
  );
}

export function useContextBanco() {
  return useContext(contextBanco);
}
