import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Inicio from "../pages/Inicio/Inicio";
import Transferencias from "../pages/Transferencias/Transferencias";
import Historial from "../pages/Historial/Historial";

export default function BottonTabNavegacion() {
  const Tab = createBottomTabNavigator();
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Inicio" component={Inicio} />
        <Tab.Screen name="Transferencias" component={Transferencias} />
        <Tab.Screen name="Historial" component={Historial} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
