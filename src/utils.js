// "2026-12-22" -> "22/12/2026" (sin pasar por Date, así no depende de la zona horaria).
export const formatoFecha = (iso) => {
  const [anio, mes, dia] = iso.split("-");
  return `${dia}/${mes}/${anio}`;
};

// Pluraliza "copia": 1 -> "1 copia"; 0 o 2 -> "0 copias", "2 copias".
export const textoCopias = (cantidad) => `${cantidad} ${cantidad === 1 ? "copia" : "copias"}`;

// Porcentaje de copias prestadas (para la barra de ocupación de cada libro).
export const porcentajePrestado = (prestadas, totales) => (totales === 0 ? 0 : Math.round((prestadas / totales) * 100));

// Cantidad de préstamos que siguen activos en la lista.
export const contarActivos = (prestamos) => prestamos.filter((prestamo) => prestamo.estado === "activo").length;
