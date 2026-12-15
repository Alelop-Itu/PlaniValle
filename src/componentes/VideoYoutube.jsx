import { View, Text, Image, TouchableOpacity, Linking, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colores from '../styles/colores';

// Saca el código del video de un enlace de YouTube (11 caracteres)
// Ej: https://www.youtube.com/watch?v=eJVVoYYpdPE → eJVVoYYpdPE
const obtenerIdYoutube = (enlace) => {
  const resultado = enlace.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/);
  return resultado ? resultado[1] : null;
};

// Muestra la miniatura del video; al tocarla se abre el enlace
const VideoYoutube = ({ enlace }) => {
  if (!enlace) {
    return null;
  }

  const id = obtenerIdYoutube(enlace);

  return (
    <TouchableOpacity style={estilos.contenedor} onPress={() => Linking.openURL(enlace)}>
      {id ? (
        <View>
          <Image
            source={{ uri: `https://img.youtube.com/vi/${id}/hqdefault.jpg` }}
            style={estilos.miniatura}
          />
          {/* Capa oscura con el botón de play encima de la imagen */}
          <View style={estilos.capaPlay}>
            <Ionicons name="play-circle" size={56} color={colores.blanco} />
          </View>
        </View>
      ) : (
        // Si no es de YouTube, solo un botón para abrir el enlace
        <View style={estilos.botonEnlace}>
          <Ionicons name="videocam" size={20} color={colores.texto} />
          <Text style={estilos.textoEnlace}>Ver video</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

export default VideoYoutube;

const estilos = StyleSheet.create({
  contenedor: {
    marginTop: 10,
  },
  miniatura: {
    width: '100%',
    height: 180,
    borderRadius: 12,
  },
  capaPlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.25)', // negro transparente
    alignItems: 'center',
    justifyContent: 'center',
  },
  botonEnlace: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: colores.celeste,
    borderRadius: 16,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  textoEnlace: {
    fontWeight: 'bold',
    color: colores.texto,
    marginLeft: 6,
  },
});