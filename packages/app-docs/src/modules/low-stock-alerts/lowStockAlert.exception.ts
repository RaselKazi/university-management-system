export class LowStockAlertException extends Error {
  constructor(message: string) {
    super(message);
    this.name = "LowStockAlertException";
  }
}
