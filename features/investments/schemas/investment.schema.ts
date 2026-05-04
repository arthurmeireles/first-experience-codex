import type { InvestmentAssetClass } from "@/features/investments/types/investment";

export type InvestmentSchemaField = {
  name: string;
  label: string;
  required: boolean;
};

export const INVESTMENT_SCHEMA_FIELDS: InvestmentSchemaField[] = [
  {
    name: "name",
    label: "Nome",
    required: true,
  },
  {
    name: "assetClass",
    label: "Classe do ativo",
    required: true,
  },
  {
    name: "broker",
    label: "Corretora",
    required: false,
  },
];

export const INVESTMENT_ASSET_CLASS_LABELS: Record<InvestmentAssetClass, string> = {
  fixed_income: "Renda fixa",
  stock: "Acao",
  fund: "Fundo",
  real_estate_fund: "FII",
  crypto: "Cripto",
  treasury: "Tesouro Direto",
  other: "Outro",
};
