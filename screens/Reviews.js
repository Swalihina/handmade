import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Reviews() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Customer Reviews</Text>

      <View style={styles.reviewCard}>
        <Text style={styles.name}>Amina</Text>
        <Text>⭐⭐⭐⭐⭐</Text>
        <Text style={styles.comment}>Beautiful product, loved it!</Text>
      </View>

      <View style={styles.reviewCard}>
        <Text style={styles.name}>Juma</Text>
        <Text>⭐⭐⭐⭐</Text>
        <Text style={styles.comment}>Good quality, fast delivery.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F7FB",
    padding: 20
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15
  },
  reviewCard: {
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 18,
    marginBottom: 15,
    elevation: 4
  },
  name: {
    fontWeight: "600",
    marginBottom: 5
  },
  comment: {
    marginTop: 5,
    color: "#555"
  }
});
