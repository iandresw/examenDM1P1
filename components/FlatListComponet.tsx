import { useContextBanco } from "@/providers/ProviderBanco";
import React from "react";
import { FlatList, Text, View, StyleSheet} from "react-native";


export default function FlatListTransacciones() {
const {  transacciones } = useContextBanco();

  return (
 <FlatList
  data={transacciones}
  keyExtractor={(item) => item.id.toString()}
  renderItem={({ item }) => (
    <View style={styles.transaccionBox}>
      <Text style={styles.transaccionTitulo}>{item.tipo}</Text>
      <Text style={styles.transaccionMonto}>${item.monto}</Text>

    </View>
  )}
  contentContainerStyle={styles.flatList}
/>
  );
}

const styles = StyleSheet.create({
  flatList: {
    padding: 10,
  },
  transaccionBox: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3, // sombra en Android
  },
  transaccionTitulo: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 5,
  },
  transaccionMonto: {
    fontSize: 14,
    color: "green",
    fontWeight: "600",
  },
  transaccionFecha: {
    fontSize: 12,
    color: "gray",
    marginTop: 5,
  },
});