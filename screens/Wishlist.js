// src/screens/Wishlist.js
import React from "react";
import { View, Text, StyleSheet } from "react-native";

import EmptyState from "../src/components/EmptyState";
import colors from "../src/styles/colors";


const WISHLIST = [];

export default function Wishlist() {
  if (WISHLIST.length === 0) {
    return <EmptyState title="No Wishlist Items" subtitle="Save items you love ❤️" />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Wishlist</Text>
      <FlatList data={WISHLIST} renderItem={() => null} />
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
  },
});
