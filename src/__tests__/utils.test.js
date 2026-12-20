// Pruebas de las funciones de formato y cálculo.
import { contarActivos, formatoFecha, porcentajePrestado, textoCopias } from "../utils.js";

describe("utils", () => {
  test("formatoFecha convierte AAAA-MM-DD en DD/MM/AAAA", () => {
    expect(formatoFecha("2026-12-22")).toBe("22/12/2026");
  });

  test("textoCopias usa singular y plural", () => {
    expect(textoCopias(1)).toBe("1 copia");
    expect(textoCopias(0)).toBe("0 copias");
    expect(textoCopias(3)).toBe("3 copias");
  });

  test("porcentajePrestado calcula el porcentaje y evita dividir por cero", () => {
    expect(porcentajePrestado(1, 4)).toBe(25);
    expect(porcentajePrestado(2, 2)).toBe(100);
    expect(porcentajePrestado(0, 0)).toBe(0);
  });

  test("contarActivos cuenta solo los préstamos activos", () => {
    expect(contarActivos([{ estado: "activo" }, { estado: "devuelto" }, { estado: "activo" }])).toBe(2);
    expect(contarActivos([])).toBe(0);
  });
});
