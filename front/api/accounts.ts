import { api } from "./client";

export interface Account {
  id: string;
  name: string;
  bank: string;
  balance: number;
  currency: string;
}

interface AccountPayload {
  name: string;
  bank: string;
  balance: number;
  currency: string;
}

export const accountsApi = {
  async getAll(): Promise<Account[]> {
    const { data } = await api.get<Account[]>("/accounts");
    return data;
  },

  async create(payload: AccountPayload): Promise<Account> {
    const { data } = await api.post<Account>("/accounts", payload);
    return data;
  },

  async update(id: string, payload: AccountPayload): Promise<Account> {
    const { data } = await api.put<Account>(`/accounts/${id}`, payload);
    return data;
  },

  async remove(id: string): Promise<void> {
    await api.delete(`/accounts/${id}`);
  },
};
