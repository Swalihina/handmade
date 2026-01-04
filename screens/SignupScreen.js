import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { useState } from "react";

export default function SignupScreen({ navigation }) {
  const [role, setRole] = useState(null);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Account</Text>

      <TextInput placeholder="Full Name" style={styles.input} />
      <TextInput placeholder="Email" style={styles.input} />
      <TextInput placeholder="Password" secureTextEntry style={styles.input} />

      {/* Role Selection */}
      <Text style={styles.roleTitle}>Register as</Text>

      <View style={styles.roleContainer}>
       <TouchableOpacity
  style={[styles.roleButton, role === "Customer" && styles.roleActive]}
  onPress={() => setRole("Customer")}
>
  <Text
    style={[styles.roleText, role === "Customer" && styles.roleTextActive]}
  >
    Customer
  </Text>
</TouchableOpacity>

<TouchableOpacity
  style={[styles.roleButton, role === "Artist" && styles.roleActive]}
  onPress={() => setRole("Artist")}
>
  <Text
    style={[styles.roleText, role === "Artist" && styles.roleTextActive]}
  >
    Artist
  </Text>
</TouchableOpacity>

      </View>

      <TouchableOpacity
        style={[styles.button, !role && { opacity: 0.5 }]}
        disabled={!role}
      >
        <Text style={styles.buttonText}>SIGN UP</Text>
      </TouchableOpacity>

      <Text style={styles.footerText}>
        Already have an account?{" "}
        <Text style={styles.link} onPress={() => navigation.navigate("Login")}>
          Login
        </Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 25,
    backgroundColor: "#f5f5f5"
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#2c3e50",
    marginBottom: 20
  },
  input: {
    backgroundColor: "#ffffff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#ddd"
  },
  roleTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
    color: "#34495e"
  },
  roleContainer: {
    flexDirection: "row",
    marginBottom: 20
  },
  roleButton: {
    flex: 1,
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    alignItems: "center",
    marginRight: 10,
    backgroundColor: "#fff"
  },
  roleActive: {
    backgroundColor:"#2980b9",
    borderColor:  "#2980b9",
  },
  roleText: {
    fontWeight: "bold",
    color: "#555"
  },
  roleTextActive: {
    color: "#fff"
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
