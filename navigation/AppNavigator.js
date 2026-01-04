import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import AdminDashboard from "../dashboards/AdminDashboard";
import ArtistDashboard from "../dashboards/ArtistDashboard";
import CustomerDashboard from "../dashboards/CustomerDashboard";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="AdminDashboard" component={AdminDashboard} />
      <Stack.Screen name="ArtistDashboard" component={ArtistDashboard} />
      <Stack.Screen name="CustomerDashboard" component={CustomerDashboard} />
    </Stack.Navigator>
  );
}
