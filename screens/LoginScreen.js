
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";

export default function LoginScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome Back</Text>
      <Text style={styles.subtitle}>Login to continue</Text>

      <TextInput placeholder="Email" style={styles.input} />
      <TextInput placeholder="Password" secureTextEntry style={styles.input} />

      {/* LOGIN button navigates directly to AdminDashboard */}
        {/* <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("AdminDashboard")}
      >
        <Text style={styles.buttonText}>LOGIN</Text>
      </TouchableOpacity>   */}

           <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("ArtistDashboard")}
      >
        <Text style={styles.buttonText}>LOGIN</Text>
      </TouchableOpacity>     
{/* 
            <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("CustomerDashboard")}
      >
        <Text style={styles.buttonText}>LOGIN</Text>
      </TouchableOpacity>     */}

      <Text style={styles.footerText}>
        Don’t have an account?{" "}
        <Text style={styles.link} onPress={() => navigation.navigate("Signup")}>
          Sign Up
        </Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    justifyContent: "center",
    padding: 25
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#2c3e50"
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 30,
    color: "#7f8c8d"
  },
  input: {
    backgroundColor: "#ffffff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#ddd"
  },
  button: {
    backgroundColor: "#2980b9",
    padding: 15,
    borderRadius: 10,
    alignItems: "center"
  },
  buttonText: {
    color: "#ffffff",
    fontWeight: "bold"
  },
  footerText: {
    marginTop: 20,
    textAlign: "center"
  },
  link: {
    color: "#2980b9",
    fontWeight: "bold"
  }
});
