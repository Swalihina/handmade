// src/screens/MyOrders.js
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import colors from "../src/styles/colors";

export default function MyOrders() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Orders</Text>

      <View style={styles.orderCard}>
        <Text style={styles.orderTitle}>Handmade Bag</Text>
        <Text style={styles.orderStatus}>Delivered ✅</Text>
        <Text style={styles.orderDate}>12 Jan 2026</Text>
      </View>

      <View style={styles.orderCard}>
        <Text style={styles.orderTitle}>Wooden Art</Text>
        <Text style={styles.orderStatusPending}>Processing ⏳</Text>
        <Text style={styles.orderDate}>15 Jan 2026</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
  },
  orderCard: {
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 15,
    marginBottom: 15,
    elevation: 4,
  },
  orderTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  orderStatus: {
    color: "green",
    marginTop: 5,
  },
  orderStatusPending: {
    color: colors.secondary,
    marginTop: 5,
  },
  orderDate: {
    marginTop: 5,
    fontSize: 12,
    color: "#777",
  },
});
