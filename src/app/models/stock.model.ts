export interface Stock {
  symbol: string;
  name: string;
  logo: string;
  price: number;
  currency: number;
  changedPrice: number;
  changedPricePercentage: number;
  dateTime: Date;
}
