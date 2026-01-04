import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import colors from "../styles/colors";


export default function AdminDashboard() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>👑 Admin Dashboard</Text>

      <TouchableOpacity style={styles.card}>
        <View style={styles.iconBox}>
          <MaterialIcons name="group" size={28} color="#E63946" />
        </View>
        <Text style={styles.cardText}>Manage Users</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card}>
        <View style={styles.iconBox}>
          <MaterialIcons name="bar-chart" size={28} color="#E63946" />
        </View>
        <Text style={styles.cardText}>Platform Earnings (10%)</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card}>
        <View style={styles.iconBox}>
          <MaterialIcons name="storefront" size={28} color="#E63946" />
        </View>
        <Text style={styles.cardText}>All Products</Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 20
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 25
  },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    flexDirection: "row",
    alignItems: "center",
    elevation: 4
  },
  iconBox: {
    backgroundColor: "#F1EFFF",
    padding: 12,
    borderRadius: 12,
    marginRight: 15
  },
  cardText: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.textDark
  }
});
