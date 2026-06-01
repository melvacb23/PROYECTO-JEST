const validarPassword = require("./password");

test("valida una contraseña correcta", () => {
  expect(validarPassword("Melva123")).toBe(true);
});

test("rechaza contraseña menor a 8 caracteres", () => {
  expect(validarPassword("Mel1")).toBe(false);
});

test("rechaza contraseña sin mayúscula", () => {
  expect(validarPassword("melva123")).toBe(false);
});

test("rechaza contraseña sin número", () => {
  expect(validarPassword("Melvaabc")).toBe(false);
});
