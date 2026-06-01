// Función que retorna una promesa
function obtenerMensaje() {
  return Promise.resolve("Prueba exitosa");
}

// Se exporta la función para poder probarla con Jest
module.exports = obtenerMensaje;