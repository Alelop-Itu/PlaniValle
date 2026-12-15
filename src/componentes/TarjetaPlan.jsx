import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colores from '../styles/colores';
import Etiqueta from './Etiqueta';
import { dias } from '../utils/dias';

// Tarjeta de una planificación semanal
// autora: si viene, es una planificación compartida conmigo
const TarjetaPlan = ({ plan, alPresionar, autora }) => {
  let total = 0;
  dias.forEach((dia) => {
    total = total + (plan[dia.clave] || []).length;
  });

  const cantidadCompartidas = (plan.compartidaCon || []).length;

  return (
    <TouchableOpacity style={estilos.tarjeta} onPress={alPresionar}>
      <View style={[estilos.circulo, autora && estilos.circuloCompartido]}>
        <Text style={estilos.textoSemana}>S{plan.semana}</Text>
      </View>

      <View style={estilos.info}>
        <Text style={estilos.tema} numberOfLines={1}>
          {plan.tema ? plan.tema : `Semana ${plan.semana}`}
        </Text>
        <Text style={estilos.detalle}>
          {autora ? `De: ${autora} · ` : ''}{total} actividades
        </Text>
        <View style={estilos.etiquetas}>
          <Etiqueta texto={plan.aula} color={colores.celeste} />
          <Etiqueta texto={plan.turno} color={colores.fondo} />
          {!autora && cantidadCompartidas > 0 ? (
            <Etiqueta texto={`👥 Compartida (${cantidadCompartidas})`} color={colores.amarillo} />
          ) : null}
        </View>
      </View>

      <Ionicons name="chevron-forward" size={22} color={colores.gris} />
    </TouchableOpacity>
  );
};

export default TarjetaPlan;

const estilos = StyleSheet.create({
  tarjeta: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colores.blanco,
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
  },
  circulo: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colores.coral,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  circuloCompartido: {
    backgroundColor: colores.verde, // verde = compartida conmigo
  },
  textoSemana: {
    fontSize: 17,
    fontWeight: 'bold',
    color: colores.blanco,
  },
  info: {
    flex: 1,
  },
  tema: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colores.texto,
  },
  detalle: {
    fontSize: 13,
    color: colores.gris,
    marginTop: 2,
  },
  etiquetas: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
});