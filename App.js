import { View, ActivityIndicator } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useFonts, Baloo2_600SemiBold, Baloo2_700Bold, Baloo2_800ExtraBold } from '@expo-google-fonts/baloo-2';
import AppNavigator from './src/navigation/AppNavigator';
import colores from './src/styles/colores';

const App = () => {
  // Carga la fuente; fuentesListas es true cuando terminó
  const [fuentesListas] = useFonts({ Baloo2_600SemiBold, Baloo2_700Bold, Baloo2_800ExtraBold });

  // Mientras carga, un indicador (sin la fuente los textos se verían distintos)
  if (!fuentesListas) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colores.fondo }}>
        <ActivityIndicator size="large" color={colores.coral} />
      </View>
    );
  }

  return (
    <>
      <AppNavigator />
      <StatusBar style="dark" />
    </>
  );
};

export default App;