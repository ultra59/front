import React, { useEffect, useState } from "react";
import {
  transactionsApi,
  Transaction,
  TransactionsFilter,
} from "../../api/transactions";

export const TransactionsPage: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(false);

  const [filter, setFilter] = useState<TransactionsFilter>({
    month: "2026-05",
  });

  const [search, setSearch] = useState("");

  const load = async () => {
    setLoading(true);
    try {
      const data = await transactionsApi.getAll({
        ...filter,
        search: search || undefined,
      });
      setTransactions(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter.month, filter.categoryId, filter.accountId]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    load();
  };

  return (
    <>
      <h1 className="page-title">Транзакции</h1>

      <div className="card" style={{ marginBottom: 12 }}>
        <form
          onSubmit={handleSearchSubmit}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
            gap: 8,
            alignItems: "flex-end",
          }}
        >
          <div className="form-group">
            <label className="form-label">Месяц</label>
            <input
              className="input"
              type="month"
              value={filter.month}
              onChange={(e) =>
                setFilter((f) => ({ ...f, month: e.target.value }))
              }
            />
          </div>

          <div className="form-group">
            <label className="form-label">Категория</label>
            <select
              className="input"
              value={filter.categoryId || ""}
              onChange={(e) =>
                setFilter((f) => ({
                  ...f,
                  categoryId: e.target.value || undefined,
                }))
              }
            >
              <option value="">Все</option>
              <option value="groceries">Продукты</option>
              <option value="salary">Зарплата</option>
              <option value="taxi">Такси</option>
              <option value="cafe">Кафе</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Счёт</label>
            <select
              className="input"
              value={filter.accountId || ""}
              onChange={(e) =>
                setFilter((f) => ({
                  ...f,
                  accountId: e.target.value || undefined,
                }))
              }
            >
              <option value="">Все</option>
              <option value="main">Текущий счёт</option>
              <option value="extra">Доп. счёт</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Поиск</label>
            <input
              className="input"
              placeholder="Поиск по пометке..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <button className="btn" type="submit">
            Применить
          </button>
        </form>
      </div>

      <div className="card">
        {loading ? (
          <div>Загрузка транзакций...</div>
        ) : transactions.length === 0 ? (
          <div style={{ fontSize: 14, color: "#6b7280" }}>
            Транзакции не найдены.
          </div>
        ) : (
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              fontSize: 13,
            }}
          >
            <thead>
              <tr
                style={{
                  textAlign: "left",
                  color: "#6b7280",
                  borderBottom: "1px solid #e5e7eb",
                }}
              >
                <th style={{ padding: "6px 0" }}>Дата</th>
                <th>Категория</th>
                <th>Счёт</th>
                <th>Сумма</th>
                <th>Пометка</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((t) => {
                const date = new Date(t.date);
                const dateLabel = date.toLocaleDateString("ru-RU", {
                  day: "numeric",
                  month: "short",
                });
                const isIncome = t.amount > 0;
                return (
                  <tr
                    key={t.id}
                    style={{ borderBottom: "1px solid #f3f4f6" }}
                  >
                    <td style={{ padding: "6px 0" }}>{dateLabel}</td>
                    <td>{t.category}</td>
                    <td>{t.account}</td>
                    <td
                      style={{
                        color: isIncome ? "#16a34a" : "#dc2626",
                        fontWeight: 600,
                      }}
                    >
                      {isIncome ? "+" : "-"}
                      {Math.abs(t.amount).toLocaleString("ru-RU")} ₽
                    </td>
                    <td>{t.note || "—"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
};
