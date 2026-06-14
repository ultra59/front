import React, { useEffect, useState } from "react";
import { accountsApi, Account } from "../../api/accounts";

interface FormState {
  id?: string;
  name: string;
  bank: string;
  balance: number;
  currency: string;
}

export const AccountsPage: React.FC = () => {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState<FormState>({
    name: "",
    bank: "",
    balance: 0,
    currency: "RUB",
  });

  const loadAccounts = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await accountsApi.getAll();
      setAccounts(data);
    } catch {
      setError("Не удалось загрузить счета");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAccounts();
  }, []);

  const openCreate = () => {
    setForm({ name: "", bank: "", balance: 0, currency: "RUB" });
    setIsModalOpen(true);
  };

  const openEdit = (acc: Account) => {
    setForm({
      id: acc.id,
      name: acc.name,
      bank: acc.bank,
      balance: acc.balance,
      currency: acc.currency,
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Удалить счёт?")) return;
    const prev = accounts;
    setAccounts((list) => list.filter((a) => a.id !== id)); // оптимистично
    try {
      await accountsApi.remove(id);
    } catch {
      setAccounts(prev); // откат
      alert("Ошибка удаления счёта");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      if (form.id) {
        const updated = await accountsApi.update(form.id, form);
        setAccounts((list) =>
          list.map((a) => (a.id === updated.id ? updated : a))
        );
      } else {
        const created = await accountsApi.create(form);
        setAccounts((list) => [created, ...list]);
      }
      setIsModalOpen(false);
    } catch {
      setError("Ошибка сохранения счёта");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <h1 className="page-title">Счета</h1>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 12,
        }}
      >
        <div style={{ fontSize: 14, color: "#6b7280" }}>
          Управляйте своими банковскими счетами
        </div>
        <button className="btn" onClick={openCreate}>
          Добавить счёт +
        </button>
      </div>

      {error && (
        <div
          style={{
            background: "#fee2e2",
            color: "#b91c1c",
            padding: "8px 12px",
            borderRadius: 8,
            fontSize: 13,
            marginBottom: 12,
          }}
        >
          {error}
        </div>
      )}

      <div className="card">
        {loading ? (
          <div>Загрузка счетов...</div>
        ) : accounts.length === 0 ? (
          <div style={{ fontSize: 14, color: "#6b7280" }}>
            Счета пока не добавлены.
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {accounts.map((acc) => (
              <div
                key={acc.id}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr auto auto",
                  gap: 8,
                  alignItems: "center",
                  padding: "8px 0",
                  borderBottom: "1px solid #e5e7eb",
                }}
              >
                <div>
                  <div style={{ fontSize: 14, fontWeight: 500 }}>
                    {acc.name}
                  </div>
                  <div
                    style={{ fontSize: 12, color: "#6b7280", marginTop: 2 }}
                  >
                    {acc.bank} • {acc.currency}
                  </div>
                </div>
                <div style={{ fontSize: 16, fontWeight: 600, textAlign: "right" }}>
                  {acc.balance.toLocaleString("ru-RU")} ₽
                </div>
                <div
                  style={{
                    display: "flex",
                    gap: 4,
                    justifyContent: "flex-end",
                  }}
                >
                  <button
                    className="btn btn--secondary"
                    onClick={() => openEdit(acc)}
                  >
                    Ред
                  </button>
                  <button
                    className="btn btn--secondary"
                    style={{ background: "#fee2e2", color: "#b91c1c" }}
                    onClick={() => handleDelete(acc.id)}
                  >
                    Удал
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {isModalOpen && (
        <div className="loader-overlay" style={{ background: "rgba(0,0,0,0.25)" }}>
          <div
            className="card"
            style={{ width: "100%", maxWidth: 420, margin: "0 16px" }}
          >
            <h2 className="page-title" style={{ fontSize: 18 }}>
              {form.id ? "Редактировать счёт" : "Новый счёт"}
            </h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Название счёта</label>
                <input
                  className="input"
                  value={form.name}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, name: e.target.value }))
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Банк</label>
                <input
                  className="input"
                  value={form.bank}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, bank: e.target.value }))
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Баланс</label>
                <input
                  className="input"
                  type="number"
                  value={form.balance}
                  onChange={(e) =>
                    setForm((f) => ({
                      ...f,
                      balance: Number(e.target.value),
                    }))
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Валюта</label>
                <select
                  className="input"
                  value={form.currency}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, currency: e.target.value }))
                  }
                >
                  <option value="RUB">RUB</option>
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                </select>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: 8,
                  marginTop: 12,
                }}
              >
                <button
                  type="button"
                  className="btn btn--secondary"
                  onClick={() => setIsModalOpen(false)}
                >
                  Отмена
                </button>
                <button className="btn" type="submit" disabled={saving}>
                  {saving ? "Сохранение..." : "Сохранить"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
