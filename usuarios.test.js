const {
  agregarUsuario,
  buscarUsuario,
  eliminarUsuario,
  limpiarUsuarios
} = require("./usuarios");

beforeEach(() => {
  limpiarUsuarios();
});

test("agrega un usuario", () => {
  const usuario = { nombre: "Melva", edad: 38 };

  expect(agregarUsuario(usuario)).toEqual(usuario);
});

test("busca un usuario por nombre", () => {
  agregarUsuario({ nombre: "Melva", edad: 38 });

  expect(buscarUsuario("Melva")).toEqual({ nombre: "Melva", edad: 38 });
});

test("elimina un usuario por nombre", () => {
  agregarUsuario({ nombre: "Melva", edad: 38 });

  eliminarUsuario("Melva");

  expect(buscarUsuario("Melva")).toBeUndefined();
});