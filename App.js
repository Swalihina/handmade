// // // // import React from 'react';
// // // // import { NavigationContainer } from '@react-navigation/native';
// // // // import { createNativeStackNavigator } from '@react-navigation/native-stack';

// // // // import LoginScreen from './screens/LoginScreen';
// // // // import HomeScreen from './screens/HomeScreen';
// // // // import DetailsScreen from './screens/DetailsScreen';
// // // // import SignupScreen from './screens/SignupScreen';
// // // // import AdminDashboard from './src/dashboards/AdminDashboard';
// // // // import ArtistDashboard from './src/dashboards/ArtistDashboard';
// // // // import CustomerDashboard from './src/dashboards/CustomerDashboard';

// // // // const Stack = createNativeStackNavigator();

// // // // export default function App() {
// // // //   return (
// // // //     <NavigationContainer>
// // // //       <Stack.Navigator initialRouteName="Login">
// // // //         <Stack.Screen
// // // //           name="Login"
// // // //           component={LoginScreen}
// // // //           options={{ headerShown: false }}
// // // //         />
// // // //         <Stack.Screen name="Home" component={HomeScreen} />
// // // //         <Stack.Screen name="Signup" component={SignupScreen} />
// // // //         <Stack.Screen name="Details" component={DetailsScreen} />
// // // //  <Stack.Screen name="AdminDashboard" component={AdminDashboard} />
// // // // <Stack.Screen name="ArtistDashboard" component={ArtistDashboard} />
// // // // <Stack.Screen name="CustomerDashboard" component={CustomerDashboard} />

// // // //       </Stack.Navigator>
// // // //     </NavigationContainer>
// // // //   );
// // // // }
// // // import React from "react";
// // // import { NavigationContainer } from "@react-navigation/native";
// // // import { createNativeStackNavigator } from "@react-navigation/native-stack";

// // // import LoginScreen from "./screens/LoginScreen";
// // // import SignupScreen from "./screens/SignupScreen";
// // // import HomeScreen from "./screens/HomeScreen";
// // // import DetailsScreen from "./screens/DetailsScreen";

// // // import AdminDashboard from "./src/dashboards/AdminDashboard";
// // // import ArtistDashboard from "./src/dashboards/ArtistDashboard";
// // // import CustomerDashboard from "./src/dashboards/CustomerDashboard";

// // // const Stack = createNativeStackNavigator();

// // // export default function App() {
// // //   return (
// // //     <NavigationContainer>
// // //       <Stack.Navigator initialRouteName="Login">
// // //         <Stack.Screen
// // //           name="Login"
// // //           component={LoginScreen}
// // //           options={{ headerShown: false }}
// // //         />
// // //         <Stack.Screen name="Signup" component={SignupScreen} />
// // //         <Stack.Screen name="Home" component={HomeScreen} />
// // //         <Stack.Screen name="Details" component={DetailsScreen} />
// // //         <Stack.Screen name="AdminDashboard" component={AdminDashboard} />
// // //         <Stack.Screen name="ArtistDashboard" component={ArtistDashboard} />
// // //         <Stack.Screen name="CustomerDashboard" component={CustomerDashboard} />
// // //       </Stack.Navigator>
// // //     </NavigationContainer>
// // //   );
// // // }
// // import React from "react";
// // import { NavigationContainer } from "@react-navigation/native";
// // import { createNativeStackNavigator } from "@react-navigation/native-stack";

// // import LoginScreen from "./screens/LoginScreen";
// // import SignupScreen from "./screens/SignupScreen";
// // import HomeScreen from "./screens/HomeScreen";
// // import DetailsScreen from "./screens/DetailsScreen";


// // import AdminDashboard from "./src/dashboards/AdminDashboard";
// // import ArtistDashboard from "./src/dashboards/ArtistDashboard";
// // import CustomerDashboard from "./src/dashboards/CustomerDashboard";

// // // customer pages
// // import BrowseProducts from "./screens/BrowseProducts";
// // import Wishlist from "./screens/Wishlist";
// // import MyOrders from "./screens/MyOrders";
// // import ProductDetails from "./screens/ProductDetails";

// // const Stack = createNativeStackNavigator();
// // const CustomerStack = createNativeStackNavigator();

// // function CustomerNavigator() {
// //   return (
// //     <CustomerStack.Navigator>
// //       <CustomerStack.Screen
// //         name="CustomerDashboardHome"
// //         component={CustomerDashboard}
// //         options={{ headerShown: false }}
// //       />
// //       <CustomerStack.Screen name="BrowseProducts" component={BrowseProducts} />
// //       <CustomerStack.Screen name="Wishlist" component={Wishlist} />
// //       <CustomerStack.Screen name="MyOrders" component={MyOrders} />
// //       <CustomerStack.Screen name="ProductDetails" component={ProductDetails} />
// //     </CustomerStack.Navigator>
// //   );
// // }

// // export default function App() {
// //   return (
// //     <NavigationContainer>
// //       <Stack.Navigator initialRouteName="Login">
// //         <Stack.Screen
// //           name="Login"
// //           component={LoginScreen}
// //           options={{ headerShown: false }}
// //         />
// //         <Stack.Screen name="Signup" component={SignupScreen} />
// //         <Stack.Screen name="Home" component={HomeScreen} />
// //         <Stack.Screen name="Details" component={DetailsScreen} />

// //         <Stack.Screen name="AdminDashboard" component={AdminDashboard} />
// //         <Stack.Screen name="ArtistDashboard" component={ArtistDashboard} />

// //         {/* Customer Full Flow */}
// //         <Stack.Screen
// //           name="CustomerDashboard"
// //           component={CustomerNavigator}
// //           options={{ headerShown: false }}
// //         />
// //       </Stack.Navigator>
// //     </NavigationContainer>
// //   );
// // }

// // import React from "react";
// // import { NavigationContainer } from "@react-navigation/native";
// // import { createNativeStackNavigator } from "@react-navigation/native-stack";

// // // Auth & common screens
// // import LoginScreen from "./screens/LoginScreen";
// // import SignupScreen from "./screens/SignupScreen";
// // import HomeScreen from "./screens/HomeScreen";
// // import DetailsScreen from "./screens/DetailsScreen";

// // // Dashboards
// // import AdminDashboard from "./src/dashboards/AdminDashboard";
// // import ArtistDashboard from "./src/dashboards/ArtistDashboard";
// // import CustomerDashboard from "./src/dashboards/CustomerDashboard";

// // // Customer screens
// // import BrowseProducts from "./screens/BrowseProducts";
// // import Wishlist from "./screens/Wishlist";
// // import MyOrders from "./screens/MyOrders";
// // import ProductDetails from "./screens/ProductDetails";

// // const Stack = createNativeStackNavigator();
// // const CustomerStack = createNativeStackNavigator();

// // /* =======================
// //    CUSTOMER NAVIGATOR
// // ======================= */
// // function CustomerNavigator() {
// //   return (
// //     <CustomerStack.Navigator>
// //       <CustomerStack.Screen
// //         name="CustomerDashboardHome"
// //         component={CustomerDashboard}
// //         options={{ headerShown: false }}
// //       />
// //       <CustomerStack.Screen
// //         name="BrowseProducts"
// //         component={BrowseProducts}
// //         options={{ title: "Browse Products" }}
// //       />
// //       <CustomerStack.Screen
// //         name="Wishlist"
// //         component={Wishlist}
// //         options={{ title: "My Wishlist" }}
// //       />
// //       <CustomerStack.Screen
// //         name="MyOrders"
// //         component={MyOrders}
// //         options={{ title: "My Orders" }}
// //       />
// //       <CustomerStack.Screen
// //         name="ProductDetails"
// //         component={ProductDetails}
// //         options={{ title: "Product Details" }}
// //       />
// //     </CustomerStack.Navigator>
// //   );
// // }

// // /* =======================
// //    MAIN APP
// // ======================= */
// // export default function App() {
// //   return (
// //     <NavigationContainer>
// //       <Stack.Navigator initialRouteName="Login">
// //         {/* AUTH */}
// //         <Stack.Screen
// //           name="Login"
// //           component={LoginScreen}
// //           options={{ headerShown: false }}
// //         />
// //         <Stack.Screen
// //           name="Signup"
// //           component={SignupScreen}
// //           options={{ title: "Create Account" }}
// //         />

// //         {/* COMMON */}
// //         <Stack.Screen name="Home" component={HomeScreen} />
// //         <Stack.Screen name="Details" component={DetailsScreen} />

// //         {/* DASHBOARDS */}
// //         <Stack.Screen
// //           name="AdminDashboard"
// //           component={AdminDashboard}
// //           options={{ headerShown: false }}
// //         />
// //         <Stack.Screen
// //           name="ArtistDashboard"
// //           component={ArtistDashboard}
// //           options={{ headerShown: false }}
// //         />

// //         {/* CUSTOMER FULL FLOW */}
// //         <Stack.Screen
// //           name="CustomerDashboard"
// //           component={CustomerNavigator}
// //           options={{ headerShown: false }}
// //         />
// //       </Stack.Navigator>
// //     </NavigationContainer>
// //   );
// // }

// import React from "react";
// import { NavigationContainer } from "@react-navigation/native";
// import { createNativeStackNavigator } from "@react-navigation/native-stack";

// // Auth & common screens
// import LoginScreen from "./screens/LoginScreen";
// import SignupScreen from "./screens/SignupScreen";
// import HomeScreen from "./screens/HomeScreen";
// import DetailsScreen from "./screens/DetailsScreen";

// // Dashboards
// import AdminDashboard from "./src/dashboards/AdminDashboard";
// import ArtistDashboard from "./src/dashboards/ArtistDashboard";
// import CustomerDashboard from "./src/dashboards/CustomerDashboard";

// // Customer screens
// import BrowseProducts from "./screens/BrowseProducts";
// import Wishlist from "./screens/Wishlist";
// import MyOrders from "./screens/MyOrders";
// import ProductDetails from "./screens/ProductDetails";

// const Stack = createNativeStackNavigator();

// /* =======================
//    CUSTOMER NAVIGATOR
// ======================= */
// function CustomerNavigator() {
//   const CustomerStack = createNativeStackNavigator(); // ✅ Move inside function
  
//   return (
//     <CustomerStack.Navigator>
//       <CustomerStack.Screen
//         name="CustomerDashboardHome"
//         component={CustomerDashboard}
//         options={{ headerShown: false }}
//       />
//       <CustomerStack.Screen
//         name="BrowseProducts"
//         component={BrowseProducts}
//         options={{ title: "Browse Products" }}
//       />
//       <CustomerStack.Screen
//         name="Wishlist"
//         component={Wishlist}
//         options={{ title: "My Wishlist" }}
//       />
//       <CustomerStack.Screen
//         name="MyOrders"
//         component={MyOrders}
//         options={{ title: "My Orders" }}
//       />
//       <CustomerStack.Screen
//         name="ProductDetails"
//         component={ProductDetails}
//         options={{ title: "Product Details" }}
//       />
//     </CustomerStack.Navigator>
//   );
// }

// /* =======================
//    MAIN APP
// ======================= */
// export default function App() {
//   return (
//     <NavigationContainer>
//       <Stack.Navigator 
//         initialRouteName="Login"
//         screenOptions={{ headerShown: true }} // ✅ Default headers
//       >
//         {/* AUTH */}
//         <Stack.Screen
//           name="Login"
//           component={LoginScreen}
//           options={{ headerShown: false }}
//         />
//         <Stack.Screen
//           name="Signup"
//           component={SignupScreen}
//           options={{ title: "Create Account" }}
//         />

//         {/* DASHBOARDS */}
//         <Stack.Screen
//           name="AdminDashboard"
//           component={AdminDashboard}
//           options={{ title: "Admin Dashboard", headerShown: false }}
//         />
//         <Stack.Screen
//           name="ArtistDashboard"
//           component={ArtistDashboard}
//           options={{ title: "Artist Dashboard", headerShown: false }}
//         />
//         <Stack.Screen
//           name="CustomerDashboard"
//           component={CustomerNavigator}
//           options={{ headerShown: false }}
//         />

//         {/* COMMON */}
//         <Stack.Screen name="Home" component={HomeScreen} />
//         <Stack.Screen name="Details" component={DetailsScreen} />
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// }
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Auth & common screens
import LoginScreen from "./screens/LoginScreen";
import SignupScreen from "./screens/SignupScreen";
import HomeScreen from "./screens/HomeScreen";
import DetailsScreen from "./screens/DetailsScreen";

// Dashboards
import AdminDashboard from "./src/dashboards/AdminDashboard";
import ArtistDashboard from "./src/dashboards/ArtistDashboard";
import CustomerDashboard from "./src/dashboards/CustomerDashboard";

// ✅ ARTIST SCREENS - Add these imports
import AddProduct from "./screens/AddProduct";
import MyProducts from "./screens/MyProducts";
import Earnings from "./screens/Earnings";
import Reviews from "./screens/Reviews";

// Customer screens
import BrowseProducts from "./screens/BrowseProducts";
import Wishlist from "./screens/Wishlist";
import MyOrders from "./screens/MyOrders";
import ProductDetails from "./screens/ProductDetails";

const Stack = createNativeStackNavigator();

/* =======================
   CUSTOMER NAVIGATOR
======================= */
function CustomerNavigator() {
  const CustomerStack = createNativeStackNavigator();
  
  return (
    <CustomerStack.Navigator>
      <CustomerStack.Screen
        name="CustomerDashboardHome"
        component={CustomerDashboard}
        options={{ headerShown: false }}
      />
      <CustomerStack.Screen
        name="BrowseProducts"
        component={BrowseProducts}
        options={{ title: "Browse Products" }}
      />
      <CustomerStack.Screen
        name="Wishlist"
        component={Wishlist}
        options={{ title: "My Wishlist" }}
      />
      <CustomerStack.Screen
        name="MyOrders"
        component={MyOrders}
        options={{ title: "My Orders" }}
      />
      <CustomerStack.Screen
        name="ProductDetails"
        component={ProductDetails}
        options={{ title: "Product Details" }}
      />
    </CustomerStack.Navigator>
  );
}

/* =======================
   ✅ ARTIST NAVIGATOR - ADD THIS!
======================= */
function ArtistNavigator() {
  const ArtistStack = createNativeStackNavigator();
  
  return (
    <ArtistStack.Navigator>
      <ArtistStack.Screen
        name="ArtistDashboardHome"
        component={ArtistDashboard}
        options={{ headerShown: false }}
      />
      <ArtistStack.Screen
        name="AddProduct"
        component={AddProduct}
        options={{ title: "Add New Product" }}
      />
      <ArtistStack.Screen
        name="MyProducts"
        component={MyProducts}
        options={{ title: "My Products" }}
      />
      <ArtistStack.Screen
        name="Earnings"
        component={Earnings}
        options={{ title: "Earnings" }}
      />
      <ArtistStack.Screen
        name="Reviews"
        component={Reviews}
        options={{ title: "Reviews" }}
      />
    </ArtistStack.Navigator>
  );
}

/* =======================
   MAIN APP
======================= */
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        {/* AUTH */}
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Signup"
          component={SignupScreen}
          options={{ title: "Create Account" }}
        />

        {/* COMMON */}
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Details" component={DetailsScreen} />

        {/* DASHBOARDS */}
        <Stack.Screen
          name="AdminDashboard"
          component={AdminDashboard}
          options={{ headerShown: false }}
        />
        
        {/* ✅ ARTIST FULL FLOW - Use navigator instead of single screen */}
        <Stack.Screen
          name="ArtistDashboard"
          component={ArtistNavigator}
          options={{ headerShown: false }}
        />

        {/* CUSTOMER FULL FLOW */}
        <Stack.Screen
          name="CustomerDashboard"
          component={CustomerNavigator}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}