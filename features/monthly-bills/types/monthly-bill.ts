export type MonthlyBillStatus = "pending" | "paid";

export type MonthlyBill = {
  id: string;
  title: string;
  amount: number;
  dueDay: number;
  status: MonthlyBillStatus;
  createdAt: Date;
  updatedAt: Date;
};
