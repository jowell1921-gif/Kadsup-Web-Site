/** El proveedor de IA ha agotado su cupo (por ejemplo, el gratuito del día): se avisa al usuario de otra forma. */
export class ErrorLimiteProveedor extends Error {
  constructor(mensaje: string) {
    super(mensaje);
    this.name = 'ErrorLimiteProveedor';
  }
}
