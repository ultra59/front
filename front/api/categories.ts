import { api } from "./client";

export interface Category {
  id: string;
  name: string;
  limit: number;
  spent: number;
}

export const categoriesApi = {
  async getAll(): Promise<Category[]> {
    const { data } = await api.get<Category[]>("/categories");
    return data;
  },
};
