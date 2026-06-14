import { api } from "./client";

export interface MonthlyStat {
  month: string;
  label: string; 
  amount: number;
  diffPercent: number;
}

export const analyticsApi = {
  async getExpensesLast6Months(): Promise<MonthlyStat[]> {
    const { data } = await api.get<MonthlyStat[]>("/analytics/expenses-6m");
    return data;
  },
};
