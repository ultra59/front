import { api } from "./client";

export interface Transaction {
  id: string;
  date: string; // ISO
  category: string;
  account: string;
  amount: number;
  note?: string;
}

export interface TransactionsFilter {
  month?: string; // "2026-05"
  categoryId?: string;
  accountId?: string;
  search?: string;
}

export const transactionsApi = {
  async getAll(filter: TransactionsFilter): Promise<Transaction[]> {
    const { data } = await api.get<Transaction[]>("/transactions", {
      params: filter,
    });
    return data;
  },

  async create(payload: Omit<Transaction, "id">): Promise<Transaction> {
    const { data } = await api.post<Transaction>("/transactions", payload);
    return data;
  },
};
