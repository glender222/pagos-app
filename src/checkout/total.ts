export function total(lineas: { precio: number; cantidad: number }[]) {
  return lineas.reduce((s, l) => s + l.precio * l.cantidad, 0);
}
// Corrige el total del carrito
