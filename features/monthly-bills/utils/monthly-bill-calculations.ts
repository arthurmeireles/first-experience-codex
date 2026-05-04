import type { MonthlyBill } from "@/features/monthly-bills/types/monthly-bill";

export function calculateMonthlyBillsSummary(bills: MonthlyBill[]) {
  return bills.reduce(
    (summary, bill) => {
      const key = bill.status === "paid" ? "paidAmount" : "pendingAmount";

      return {
        ...summary,
        [key]: summary[key] + bill.amount,
        totalAmount: summary.totalAmount + bill.amount,
      };
    },
    {
      paidAmount: 0,
      pendingAmount: 0,
      totalAmount: 0,
    },
  );
}

export function sortMonthlyBillsByDueDay(bills: MonthlyBill[]) {
  return [...bills].sort((firstBill, secondBill) => {
    if (firstBill.dueDay === secondBill.dueDay) {
      return firstBill.title.localeCompare(secondBill.title);
    }

    return firstBill.dueDay - secondBill.dueDay;
  });
}
