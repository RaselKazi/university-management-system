export class PriceException extends Error {
  constructor(message: string) {
    super(message);
    this.name = "PriceException";
  }
}
