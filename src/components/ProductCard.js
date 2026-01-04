// src/components/ProductCard.js
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import colors from "../styles/colors";

export default function ProductCard({ item, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <Text style={styles.image}>{item.image}</Text>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.price}>{item.price}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    width: "48%",
    padding: 15,
    borderRadius: 18,
    marginBottom: 15,
    elevation: 5,
  },
  image: {
    fontSize: 42,
    textAlign: "center",
    marginBottom: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
  },
  price: {
    marginTop: 5,
    fontSize: 14,
    color: colors.secondary,
    fontWeight: "bold",
  },
});
