// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   ScrollView
// } from "react-native";
// import { MaterialIcons } from "@expo/vector-icons";
// import colors from "../styles/colors";


// export default function ArtistDashboard({ navigation }) {

//   return (
//     <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      
//       {/* HEADER */}
//       <View style={styles.header}>
//         <View>
//           <Text style={styles.welcome}>Welcome back 👋</Text>
//           <Text style={styles.name}>Artist</Text>
//         </View>
//         <View style={styles.avatar}>
//           <MaterialIcons name="person" size={28} color="#fff" />
//         </View>
//       </View>

//       {/* STATS */}
//       <View style={styles.statsRow}>
//         <View style={styles.statCard}>
//           <Text style={styles.statNumber}>12</Text>
//           <Text style={styles.statLabel}>Products</Text>
//         </View>
//         <View style={styles.statCard}>
//           <Text style={styles.statNumber}>$540</Text>
//           <Text style={styles.statLabel}>Earnings</Text>
//         </View>
//         <View style={styles.statCard}>
//           <Text style={styles.statNumber}>24</Text>
//           <Text style={styles.statLabel}>Orders</Text>
//         </View>
//       </View>

//       {/* ACTION GRID */}
//       <View style={styles.grid}>
//        <DashboardCard
//   icon="add-box"
//   label="Add Product"
//   color="#6C4AB6"
//   onPress={() => navigation.navigate("AddProduct")}
// />

//         <DashboardCard
//           icon="inventory"
//           label="My Products"
//           color="#8D72E1"
//         />
//         <DashboardCard
//           icon="attach-money"
//           label="Earnings"
//           color="#00B894"
//         />
//         <DashboardCard
//           icon="reviews"
//           label="Reviews"
//           color="#F4A261"
//         />
//       </View>

//     </ScrollView>
//   );
// }

// /* REUSABLE CARD COMPONENT */
// function DashboardCard({ icon, label, color, onPress }) {
//   return (
//     <TouchableOpacity style={styles.actionCard} onPress={onPress}>

//       <View style={[styles.iconCircle, { backgroundColor: color }]}>
//         <MaterialIcons name={icon} size={26} color="#fff" />
//       </View>
//       <Text style={styles.actionText}>{label}</Text>
//     </TouchableOpacity>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#F6F7FB",
//     padding: 20
//   },

//   /* HEADER */
//   header: {
//     backgroundColor: colors.primary,
//     borderRadius: 25,
//     padding: 20,
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     marginBottom: 25
//   },
//   welcome: {
//     color: "#EDE9FF",
//     fontSize: 14
//   },
//   name: {
//     color: "#fff",
//     fontSize: 22,
//     fontWeight: "bold"
//   },
//   avatar: {
//     backgroundColor: "rgba(255,255,255,0.3)",
//     padding: 12,
//     borderRadius: 50
//   },

//   /* STATS */
//   statsRow: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     marginBottom: 30
//   },
//   statCard: {
//     backgroundColor: "#fff",
//     width: "30%",
//     padding: 15,
//     borderRadius: 18,
//     alignItems: "center",
//     elevation: 5
//   },
//   statNumber: {
//     fontSize: 20,
//     fontWeight: "bold",
//     color: colors.primary
//   },
//   statLabel: {
//     fontSize: 12,
//     color: "#777",
//     marginTop: 5
//   },

//   /* GRID */
//   grid: {
//     flexDirection: "row",
//     flexWrap: "wrap",
//     justifyContent: "space-between"
//   },
//   actionCard: {
//     backgroundColor: "#fff",
//     width: "47%",
//     paddingVertical: 25,
//     borderRadius: 20,
//     alignItems: "center",
//     marginBottom: 15,
//     elevation: 6
//   },
//   iconCircle: {
//     width: 55,
//     height: 55,
//     borderRadius: 30,
//     justifyContent: "center",
//     alignItems: "center",
//     marginBottom: 10
//   },
//   actionText: {
//     fontSize: 14,
//     fontWeight: "600"
//   }
// });
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

// ✅ Remove this line temporarily
// import colors from "../styles/colors";

export default function ArtistDashboard({ navigation }) {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      
      {/* HEADER */}
      <View style={styles.header}>
        <View>
          <Text style={styles.welcome}>Welcome back 👋</Text>
          <Text style={styles.name}>Artist</Text>
        </View>
        <View style={styles.avatar}>
          <MaterialIcons name="person" size={28} color="#fff" />
        </View>
      </View>

      {/* STATS */}
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>12</Text>
          <Text style={styles.statLabel}>Products</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>$540</Text>
          <Text style={styles.statLabel}>Earnings</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>24</Text>
          <Text style={styles.statLabel}>Orders</Text>
        </View>
      </View>

      {/* ACTION GRID */}
      <View style={styles.grid}>
       <DashboardCard
  icon="add-box"
  label="Add Product"
  color="#6C4AB6"
  onPress={() => navigation.navigate("AddProduct")} // ✅ Now it will work!
/>

<DashboardCard
  icon="inventory"
  label="My Products"
  color="#8D72E1"
  onPress={() => navigation.navigate("MyProducts")} // ✅ Add this
/>

<DashboardCard
  icon="attach-money"
  label="Earnings"
  color="#00B894"
  onPress={() => navigation.navigate("Earnings")} // ✅ Add this
/>

<DashboardCard
  icon="reviews"
  label="Reviews"
  color="#F4A261"
  onPress={() => navigation.navigate("Reviews")} // ✅ Add this
/>
      </View>

    </ScrollView>
  );
}

/* REUSABLE CARD COMPONENT */
function DashboardCard({ icon, label, color, onPress }) {
  return (
    <TouchableOpacity style={styles.actionCard} onPress={onPress}>
      <View style={[styles.iconCircle, { backgroundColor: color }]}>
        <MaterialIcons name={icon} size={26} color="#fff" />
      </View>
      <Text style={styles.actionText}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F7FB",
    padding: 20
  },

  /* HEADER */
  header: {
    backgroundColor: "#6C4AB6", // ✅ Direct color instead of colors.primary
    borderRadius: 25,
    padding: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25
  },
  welcome: {
    color: "#EDE9FF",
    fontSize: 14
  },
  name: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold"
  },
  avatar: {
    backgroundColor: "rgba(255,255,255,0.3)",
    padding: 12,
    borderRadius: 50
  },

  /* STATS */
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30
  },
  statCard: {
    backgroundColor: "#fff",
    width: "30%",
    padding: 15,
    borderRadius: 18,
    alignItems: "center",
    elevation: 5
  },
  statNumber: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#6C4AB6" // ✅ Direct color
  },
  statLabel: {
    fontSize: 12,
    color: "#777",
    marginTop: 5
  },

  /* GRID */
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between"
  },
  actionCard: {
    backgroundColor: "#fff",
    width: "47%",
    paddingVertical: 25,
    borderRadius: 20,
    alignItems: "center",
    marginBottom: 15,
    elevation: 6
  },
  iconCircle: {
    width: 55,
    height: 55,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10
  },
  actionText: {
    fontSize: 14,
    fontWeight: "600"
  }
});