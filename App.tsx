import React from "react";
import ProviderBanco from "./providers/ProviderBanco";
import BottonTabNavegacion from "./components/BottonTabNavegacion";

export default function App() {
  return (
    <ProviderBanco>
      <BottonTabNavegacion />
    </ProviderBanco>
  );
}
