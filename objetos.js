// Función que crea un objeto usuario
function crearUsuario(nombre, edad) {
  return {
    nombre: nombre,
    edad: edad,
    activo: true
  };
}

// Se exporta la función para poder probarla con Jest
module.exports = crearUsuario;