import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

// Datos de conexión tomados del archivo .env
const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const clave = process.env.EXPO_PUBLIC_SUPABASE_KEY;

// Cliente único que usa toda la app
const supabase = createClient(url, clave, {
  auth: {
    storage: AsyncStorage,      // guarda la sesión en el celular
    autoRefreshToken: true,     // renueva la sesión sola
    persistSession: true,       // la sesión sigue al cerrar la app
    detectSessionInUrl: false,  // solo se usa en web
  },
});

export default supabase;