import { TouchableOpacity } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import colores from '../styles/colores';
import fuentes from '../styles/fuentes';
import { cerrarSesion } from '../services/sesion';

import Inicio from '../screens/Inicio';
import Repositorio from '../screens/Repositorio';
import Actividades from '../screens/Actividades';
import Planificacion from '../screens/Planificacion';
import Calendario from '../screens/Calendario';

const Tab = createBottomTabNavigator();

const salir = async (navigation) => {
  await cerrarSesion();
  navigation.replace('Login');
};

// Colores de una pestaña: ícono y texto en su color, fondo pastel cuando está elegida
const colorPestana = (color, fondo) => ({
  tabBarActiveTintColor: color,
  tabBarInactiveTintColor: color,
  tabBarActiveBackgroundColor: fondo,
});

const MenuInferior = () => {
  return (
    <Tab.Navigator
      screenOptions={({ navigation }) => ({
        headerStyle: { backgroundColor: colores.fondo },
        headerTintColor: colores.texto,
        headerTitleStyle: { fontFamily: fuentes.titulo, fontSize: 24 },
        headerShadowVisible: false,
        tabBarStyle: { backgroundColor: colores.blanco, height: 66, borderTopColor: colores.borde },
        tabBarItemStyle: { borderRadius: 14, margin: 4 },
        tabBarLabelStyle: { fontFamily: fuentes.negrita, fontSize: 12 },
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
          headerShown: false, // la ilustración ocupa el lugar del encabezado
          ...colorPestana(colores.coral, colores.coralClaro),
          tabBarIcon: ({ color, size }) => <Ionicons name="home-outline" size={size} color={color} />,
        }}
      />
      <Tab.Screen
        name="Repositorio"
        component={Repositorio}
        options={{
          ...colorPestana(colores.coral, colores.coralClaro),
          tabBarIcon: ({ color, size }) => <Ionicons name="folder-open-outline" size={size} color={color} />,
        }}
      />
      <Tab.Screen
        name="Actividades"
        component={Actividades}
        options={{
          ...colorPestana('#4CB33A', colores.verdeClaro), // verde un poco más oscuro para que se lea
          tabBarIcon: ({ color, size }) => <Ionicons name="extension-puzzle-outline" size={size} color={color} />,
        }}
      />
      <Tab.Screen
        name="Planificacion"
        component={Planificacion}
        options={{
          title: 'Planificar',
          ...colorPestana(colores.azul, colores.celesteClaro),
          tabBarIcon: ({ color, size }) => <Ionicons name="clipboard-outline" size={size} color={color} />,
        }}
      />
      <Tab.Screen
        name="Calendario"
        component={Calendario}
        options={{
          ...colorPestana(colores.morado, colores.moradoClaro),
          tabBarIcon: ({ color, size }) => <Ionicons name="calendar-outline" size={size} color={color} />,
        }}
      />
    </Tab.Navigator>
  );
};

export default MenuInferior;