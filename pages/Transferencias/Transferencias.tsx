import { View, Text, TextInput, Button, Alert, StyleSheet } from "react-native";
import React, { useState } from "react";
import { useContextBanco } from "../../providers/ProviderBanco";

export default function Transferencias() {
  const { transferir } = useContextBanco();
  const [cuenta, setCuenta] = useState("");
  const [nombre, setNombre] = useState("");
  const [monto, setMonto] = useState("");

  function realizarTransferencia() {
    const montoNum = parseFloat(monto);
    if (isNaN(montoNum) || montoNum <= 0) {
      Alert.alert("Error", "Ingrese un monto válido");
      return;
    }

    try {
      transferir(montoNum, nombre || cuenta);
      Alert.alert("Éxito", "Transferencia realizada correctamente");
      setCuenta("");
      setNombre("");
      setMonto("");
    } catch (e: any) {
      Alert.alert("Error", e.message);
    }
  }

  return (
    <View style={styles.container}>
      <Text>Cuenta Destino:</Text>
      <TextInput
        style={styles.input}
        placeholder="Número de Cuenta"
        value={cuenta}
        onChangeText={setCuenta}
      />
      <Text>Nombre Destinatario:</Text>
      <TextInput
        style={styles.input}
        placeholder="Nombre"
        value={nombre}
        onChangeText={setNombre}
      />
      <Text>Monto a Transferir:</Text>
      <TextInput
        style={styles.input}
        placeholder="Monto"
        value={monto}
        onChangeText={setMonto}
        keyboardType="numeric"
      />
      <Button title="Transferir" onPress={realizarTransferencia} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    marginVertical: 5,
    padding: 8
  }
});
