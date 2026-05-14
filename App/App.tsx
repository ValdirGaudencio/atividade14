import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function App() {
  const [logado, setLogado] = useState<boolean>(false);

  function trocarLogin(): void {
    setLogado(!logado);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.texto}>
        {logado ? "Login realizado" : "Faça login"}
      </Text>

      <TouchableOpacity style={styles.botao} onPress={trocarLogin}>
        <Text style={styles.textoBotao}>Clique aqui</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },

  texto: {
    fontSize: 24,
    marginBottom: 20,
    fontWeight: "bold",
  },

  botao: {
    backgroundColor: "#6c63ff",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 10,
  },

  textoBotao: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
