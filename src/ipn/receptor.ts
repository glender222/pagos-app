export function recibir(cuerpo: string) {
  return JSON.parse(cuerpo);
}
// Firma HMAC en las notificaciones IPN
