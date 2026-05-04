export type InvestmentAssetClass =
  | "fixed_income"
  | "stock"
  | "fund"
  | "real_estate_fund"
  | "crypto"
  | "treasury"
  | "other";

export type InvestmentBroker = {
  id: string;
  name: string;
};

export type Investment = {
  id: string;
  title: string;
  amount: number;
  name?: string;
  assetClass?: InvestmentAssetClass;
  brokerId?: string;
  quantity?: number;
  averagePrice?: number;
  currentPrice?: number;
  createdAt: Date;
  updatedAt: Date;
};


export type InvestmentPosition = {
  investmentId: string;
  investedAmount: number;
  currentAmount: number;
  profitabilityAmount: number;
  profitabilityPercent: number;
};
