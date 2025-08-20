
import { View, Text, FlatList, StyleSheet } from "react-native";
import React from "react";
import { useContextBanco } from "../../providers/ProviderBanco";
import FlatListTransacciones from "@/components/FlatListComponet";

export default function Historico() {
  const { transacciones } = useContextBanco();

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Histórico de Transacciones</Text>
      <Text>Total: {transacciones.length}</Text>

        <FlatListTransacciones></FlatListTransacciones>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  titulo: { fontSize: 18, fontWeight: "bold", marginBottom: 10 }
});
