import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { Faculdade } from "../data/rotas";

type Props = {
  faculdades: Faculdade[];
  onSelect: (faculdade: Faculdade) => void;
};

export default function SelecaoRota({ faculdades, onSelect }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Selecione a faculdade</Text>

      <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
      {faculdades.map((faculdade) => (
        <TouchableOpacity
          key={faculdade.id}
          style={styles.button}
          onPress={() => onSelect(faculdade)}
        >
          <Text style={styles.text}>{faculdade.nome}</Text>
        </TouchableOpacity>
      ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    width: "90%",
    maxHeight: 200,
    elevation: 5,
  },
  title: {
    fontSize: 16,
    marginBottom: 10,
    fontWeight: "bold",
  },
  list:{
    flexGrow: 0,
  },
  button: {
    padding: 10,
  },
  text: {
    fontSize: 14,
  },
});