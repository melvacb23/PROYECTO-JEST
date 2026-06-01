const crearUsuario = require("./objetos");

test("debe crear un objeto usuario", () => {
  expect(crearUsuario("Melva", 38)).toEqual({
    nombre: "Melva",
    edad: 38,
    activo: true
  });
});