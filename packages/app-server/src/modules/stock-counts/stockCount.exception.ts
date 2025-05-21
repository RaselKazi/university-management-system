export class StockCountException extends Error {
  constructor(message: string) {
    super(message);
    this.name = "StockCountException";
  }
}
