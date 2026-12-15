import { TouchableOpacity } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import colores from '../styles/colores';
import { cerrarSesion } from '../services/sesion';

import Inicio from '../screens/Inicio';
import Repositorio from '../screens/Repositorio';
import Actividades from '../screens/Actividades';
import Planificacion from '../screens/Planificacion';
import Calendario from '../screens/Calendario';

const Tab = createBottomTabNavigator();

// Cierra la sesión y vuelve al Login
const salir = async (navigation) => {
  await cerrarSesion();
  navigation.replace('Login');
};

const MenuInferior = () => {
  return (
    <Tab.Navigator
      // screenOptions como función: recibe navigation para usarlo en el botón
      screenOptions={({ navigation }) => ({
        headerStyle: { backgroundColor: colores.fondo },
        headerTintColor: colores.texto,
        headerTitleStyle: { fontWeight: 'bold' },
        tabBarStyle: { backgroundColor: colores.blanco },
        tabBarActiveTintColor: colores.coral,
        tabBarInactiveTintColor: colores.gris,
        headerRight: () => (
          <TouchableOpacity style={{ marginRight: 16 }} onPress={() => salir(navigation)}>
            <Ionicons name="log-out-outline" size={24} color={colores.texto} />
          </TouchableOpacity>
        ),
      })}
    >
      <Tab.Screen
        name="Inicio"
        component={Inicio}
        options={{
          tabBarIcon: ({ color, size }) => <Ionicons name="home" size={size} color={color} />,
        }}
      />
      <Tab.Screen
        name="Repositorio"
        component={Repositorio}
        options={{
          tabBarIcon: ({ color, size }) => <Ionicons name="folder-open" size={size} color={color} />,
        }}
      />
      <Tab.Screen
        name="Actividades"
        component={Actividades}
        options={{
          tabBarIcon: ({ color, size }) => <Ionicons name="extension-puzzle" size={size} color={color} />,
        }}
      />
      <Tab.Screen
        name="Planificacion"
        component={Planificacion}
        options={{
          title: 'Planificación',
          tabBarIcon: ({ color, size }) => <Ionicons name="clipboard" size={size} color={color} />,
        }}
      />
      <Tab.Screen
        name="Calendario"
        component={Calendario}
        options={{
          tabBarIcon: ({ color, size }) => <Ionicons name="calendar" size={size} color={color} />,
        }}
      />
    </Tab.Navigator>
  );
};

export default MenuInferior;