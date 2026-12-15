import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import colores from '../styles/colores';
import fuentes from '../styles/fuentes';

import Login from '../screens/Login';
import MenuInferior from './MenuInferior';
import DetallePlanificacion from '../screens/DetallePlanificacion';
import SubirPlanificacion from '../screens/SubirPlanificacion';
import NuevaActividad from '../screens/NuevaActividad';
import DetalleActividad from '../screens/DetalleActividad';
import EditorPlanificacion from '../screens/EditorPlanificacion';
import VerPlanificacion from '../screens/VerPlanificacion';
import CompartirPlanificacion from '../screens/CompartirPlanificacion';
import FormularioCalendario from '../screens/FormularioCalendario';
import Usuarias from '../screens/Usuarias';
import NuevaUsuaria from '../screens/NuevaUsuaria';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          headerStyle: { backgroundColor: colores.fondo },
          headerTintColor: colores.texto,
          headerTitleStyle: { fontFamily: fuentes.titulo, fontSize: 21 },
          headerShadowVisible: false,
        }}
      >
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Principal" component={MenuInferior} />

        {/* Repositorio */}
        <Stack.Screen name="DetallePlanificacion" component={DetallePlanificacion} options={{ headerShown: true, title: 'Planificación' }} />
        <Stack.Screen name="SubirPlanificacion" component={SubirPlanificacion} options={{ headerShown: true, title: 'Subir planificación' }} />

        {/* Actividades */}
        <Stack.Screen name="NuevaActividad" component={NuevaActividad} options={{ headerShown: true, title: 'Nueva actividad' }} />
        <Stack.Screen name="DetalleActividad" component={DetalleActividad} options={{ headerShown: true, title: 'Actividad' }} />

        {/* Planificación semanal */}
        <Stack.Screen name="EditorPlanificacion" component={EditorPlanificacion} options={{ headerShown: true, title: 'Nueva planificación' }} />
        <Stack.Screen name="VerPlanificacion" component={VerPlanificacion} options={{ headerShown: true, title: 'Planificación semanal' }} />
        <Stack.Screen name="CompartirPlanificacion" component={CompartirPlanificacion} options={{ headerShown: true, title: 'Compartir' }} />

        {/* Calendario */}
        <Stack.Screen name="FormularioCalendario" component={FormularioCalendario} options={{ headerShown: true, title: 'Agregar al calendario' }} />

        {/* Usuarias (solo administradora) */}
        <Stack.Screen name="Usuarias" component={Usuarias} options={{ headerShown: true, title: 'Usuarias' }} />
        <Stack.Screen name="NuevaUsuaria" component={NuevaUsuaria} options={{ headerShown: true, title: 'Nueva cuenta' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;