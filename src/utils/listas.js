// Deja cada valor una sola vez: ['A', 'B', 'A'] → ['A', 'B']
export const quitarRepetidos = (lista) => {
  return lista.filter((valor, posicion) => lista.indexOf(valor) === posicion);
};

// Convierte un texto en lista: una línea = un elemento
// Quita líneas vacías y guiones o viñetas del inicio ("- ", "• ")
export const separarLineas = (texto) => {
  if (!texto) {
    return [];
  }
  return texto
    .split('\n')
    .map((linea) => linea.replace(/^[-•*]\s*/, '').trim())
    .filter((linea) => linea !== '');
};