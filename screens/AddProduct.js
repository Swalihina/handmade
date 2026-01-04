import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import colors from "../src/styles/colors";

export default function AddProduct() {
  const [name, setName] = useState("");
  const [Address,setAddress]=useState("");
  const [price, setPrice] = useState("");

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Add New Product</Text>

      <TextInput
        placeholder="Product name"
        style={styles.input}
        value={name}
        onChangeText={setName}
      />
      <TextInput
        placeholder="Artist Address"
        style={styles.input}
        value={Address}
        onChangeText={setAddress}
        />
 <TouchableOpacity
 style={styles.button}
 >
 
<Text style={styles.buttonText}>TRY</Text>
 </TouchableOpacity>
 
{/* <image 
style={styles.image}
source={require("../assets/image1.png")}
/> */}

 

      <TextInput
        placeholder="Price"
        style={styles.input}
        keyboardType="numeric"
        value={price}
        onChangeText={setPrice}
      />

      <TextInput
        placeholder="Description"
        style={[styles.input, styles.textArea]}
        multiline
      />

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Publish Product</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#F6F7FB",
    padding: 20,
    flex: 1
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 15,
    marginBottom: 15
  },
  textArea: {
    height: 120
  },
  button: {
    backgroundColor: "#8D72E1",
    padding: 16,
    borderRadius: 30,
    marginTop: 10
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "600"
  }
});
