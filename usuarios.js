let usuarios = [];

function agregarUsuario(usuario) {
  usuarios.push(usuario);
  return usuario;
}

function buscarUsuario(nombre) {
  return usuarios.find(usuario => usuario.nombre === nombre);
}

function eliminarUsuario(nombre) {
  usuarios = usuarios.filter(usuario => usuario.nombre !== nombre);
  return usuarios;
}

function limpiarUsuarios() {
  usuarios = [];
}

module.exports = {
  agregarUsuario,
  buscarUsuario,
  eliminarUsuario,
  limpiarUsuarios
};