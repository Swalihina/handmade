// import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
// import { MaterialIcons } from "@expo/vector-icons";
// import colors from "../styles/colors";


// export default function CustomerDashboard() {
//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>🛍️ Customer Dashboard</Text>

//       <TouchableOpacity style={styles.card}>
//         <View style={styles.iconBox}>
//           <MaterialIcons name="store" size={28} color={colors.secondary} />
//         </View>
//         <Text style={styles.cardText}>Browse Products</Text>
//       </TouchableOpacity>

//       <TouchableOpacity style={styles.card}>
//         <View style={styles.iconBox}>
//           <MaterialIcons name="favorite" size={28} color={colors.secondary} />
//         </View>
//         <Text style={styles.cardText}>Wishlist</Text>
//       </TouchableOpacity>

//       <TouchableOpacity style={styles.card}>
//         <View style={styles.iconBox}>
//           <MaterialIcons name="shopping-bag" size={28} color={colors.secondary} />
//         </View>
//         <Text style={styles.cardText}>My Orders</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: colors.background,
//     padding: 20
//   },
//   title: {
//     fontSize: 26,
//     fontWeight: "bold",
//     marginBottom: 25
//   },
//   card: {
//     backgroundColor: "#fff",
//     padding: 20,
//     borderRadius: 15,
//     marginBottom: 15,
//     flexDirection: "row",
//     alignItems: "center",
//     elevation: 4
//   },
//   iconBox: {
//     backgroundColor: "#F1EFFF",
//     padding: 12,
//     borderRadius: 12,
//     marginRight: 15
//   },
//   cardText: {
//     fontSize: 18,
//     fontWeight: "600",
//     color: colors.textDark
//   }
// });
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

import colors from "../styles/colors";

export default function CustomerDashboard() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🛍️ Customer Dashboard</Text>

      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate("BrowseProducts")}
        activeOpacity={0.85}
      >
        <View style={styles.iconBox}>
          <MaterialIcons name="store" size={28} color={colors.secondary} />
        </View>
        <Text style={styles.cardText}>Browse Products</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate("Wishlist")}
        activeOpacity={0.85}
      >
        <View style={styles.iconBox}>
          <MaterialIcons name="favorite" size={28} color={colors.secondary} />
        </View>
        <Text style={styles.cardText}>Wishlist</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate("MyOrders")}
        activeOpacity={0.85}
      >
        <View style={styles.iconBox}>
          <MaterialIcons name="shopping-bag" size={28} color={colors.secondary} />
        </View>
        <Text style={styles.cardText}>My Orders</Text>
      </TouchableOpacity>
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
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 25,
  },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    flexDirection: "row",
    alignItems: "center",
    elevation: 4,
  },
  iconBox: {
    backgroundColor: "#F1EFFF",
    padding: 12,
    borderRadius: 12,
    marginRight: 15,
  },
  cardText: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.textDark,
  },
});
