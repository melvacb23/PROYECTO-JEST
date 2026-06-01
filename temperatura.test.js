const {
  celsiusAFahrenheit,
  fahrenheitACelsius
} = require("./temperatura");

test("convierte Celsius a Fahrenheit", () => {
  expect(celsiusAFahrenheit(0)).toBe(32);
});

test("convierte Fahrenheit a Celsius", () => {
  expect(fahrenheitACelsius(32)).toBe(0);
});