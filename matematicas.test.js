// Se importa la función sumar desde el archivo matematicas.js
const sumar = require("./matematicas");

// Prueba automatizada para verificar la suma
test(" adds 1 + 2 to equal 3", () => {
  expect(sumar(3, 4)).toBe(7);
});
