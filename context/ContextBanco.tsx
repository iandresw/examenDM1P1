import { createContext } from "react";

export interface Transaccion {
  id: number;
  tipo: string; 
  monto: number;
}

export const contextBanco = createContext({
  saldo: 10000,
  transacciones: [] as Transaccion[],
  depositar: () => {},
  transferir: (monto: number, destinatario: string) => {}
});
