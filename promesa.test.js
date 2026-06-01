const obtenerMensaje = require("./promesa");

test("debe resolver una promesa correctamente", async () => {
  const mensaje = await obtenerMensaje();

  expect(mensaje).toBe("Prueba exitosa");
});