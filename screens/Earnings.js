import React from "react";
import { View, Text, StyleSheet } from "react-native";
import colors from "../src/styles/colors";

export default function Earnings() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Earnings</Text>

      <View style={styles.totalCard}>
        <Text style={styles.totalLabel}>Total Earnings</Text>
        <Text style={styles.totalAmount}>$540</Text>
      </View>

      <View style={styles.historyCard}>
        <Text style={styles.history}>Jan 2026 - $120</Text>
        <Text style={styles.history}>Feb 2026 - $200</Text>
        <Text style={styles.history}>Mar 2026 - $220</Text>
      </View>

       {/* <View style ={styles.profitCard}>
        <Text style={styles.sectionText}>Expected profits</Text>
        <Text style={styles.profit}>Jan 2016-$3000</Text>
        <Text styles={styles.profit}>Feb 2016-$10000</Text>
        <Text style={styles.profit}>March 2016-$15000</Text>
    
        
    </View> */}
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
    marginBottom: 20
  },
  totalCard: {
    backgroundColor: colors.primary,
    borderRadius: 20,
    padding: 25,
    marginBottom: 20
  },
  totalLabel: {
    color: "#EDE9FF"
  },
  totalAmount: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 5
  },
  historyCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    elevation: 4
  },
  history: {
    marginBottom: 10,
    fontWeight: "500"
  },
 
});
