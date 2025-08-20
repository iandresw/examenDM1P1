import React from "react";
import { Button, FlatList, StyleSheet, Text, View } from "react-native";
import { useContextBanco } from "../../providers/ProviderBanco";
import FlatListTransacciones from "@/components/FlatListComponet";

export default function Inicio() {
  const { saldo, depositar, transacciones } = useContextBanco();

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Bienvenido a tu Banco</Text>
      <Text style={styles.saldo}>Saldo Actual: L. {saldo}</Text>
      <Button title="Depositar L.500" onPress={depositar} />

      <Text style={styles.subtitulo}>Transacciones:</Text>
    <FlatListTransacciones></FlatListTransacciones>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  titulo: { fontSize: 20, fontWeight: "bold" },
  saldo: { fontSize: 18, marginVertical: 10 },
  subtitulo: { marginTop: 20, fontWeight: "bold" },
  flatList:{marginTop: 20, fontWeight: "bold"}
});


