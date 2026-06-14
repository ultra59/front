import React, { useEffect, useState } from "react";
import { analyticsApi, MonthlyStat } from "../../api/analytics";

export const AnalyticsPage: React.FC = () => {
  const [stats, setStats] = useState<MonthlyStat[]>([]);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data = await analyticsApi.getExpensesLast6Months();
      setStats(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const maxValue =
    stats.length > 0 ? Math.max(...stats.map((s) => s.amount)) : 0;

  const total = stats.reduce((sum, s) => sum + s.amount, 0);
  const avg = stats.length ? total / stats.length : 0;
  const max = maxValue;
  const min = stats.length ? Math.min(...stats.map((s) => s.amount)) : 0;

  return (
    <>
      <h1 className="page-title">Аналитика</h1>

      <div className="grid-2">
        <div className="card">
          <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 8 }}>
            Расходы за последние полгода
          </div>
          {loading ? (
            <div>Загрузка...</div>
          ) : stats.length === 0 ? (
            <div style={{ fontSize: 14, color: "#6b7280" }}>
              Недостаточно данных для аналитики.
            </div>
          ) : (
            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
                gap: 8,
                height: 180,
                paddingBottom: 8,
              }}
            >
              {stats.map((s) => {
                const height =
                  maxValue > 0 ? (s.amount / maxValue) * 100 : 0;
                return (
                  <div
                    key={s.month}
                    style={{
                      flex: 1,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 4,
                    }}
                  >
                    <div
                      style={{
                        width: "100%",
                        height: `${height}%`,
                        background: "#2563eb",
                        borderRadius: 6,
                      }}
                    />
                    <div style={{ fontSize: 12, color: "#6b7280" }}>
                      {s.label}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="card">
          <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 8 }}>
            Разница по месяцам
          </div>
          {stats.length === 0 ? (
            <div style={{ fontSize: 14, color: "#6b7280" }}>
              Нет данных для отображения.
            </div>
          ) : (
            <>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  fontSize: 13,
                  marginBottom: 12,
                }}
              >
                <thead>
                  <tr style={{ textAlign: "left", color: "#6b7280" }}>
                    <th>Месяц</th>
                    <th>Сумма</th>
                    <th>Изм.</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.map((s) => (
                    <tr key={s.month}>
                      <td style={{ padding: "4px 0" }}>{s.label}</td>
                      <td style={{ padding: "4px 0" }}>
                        {s.amount.toLocaleString("ru-RU")} ₽
                      </td>
                      <td
                        style={{
                          padding: "4px 0",
                          color:
                            s.diffPercent > 0
                              ? "#16a34a"
                              : s.diffPercent < 0
                              ? "#dc2626"
                              : "#6b7280",
                        }}
                      >
                        {s.diffPercent > 0 ? "+" : ""}
                        {s.diffPercent.toFixed(0)}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div style={{ fontSize: 13, color: "#4b5563" }}>
                <div>
                  Средние расходы за месяц:{" "}
                  <b>{avg.toLocaleString("ru-RU")} ₽</b>
                </div>
                <div>
                  Максимальные расходы:{" "}
                  <b>{max.toLocaleString("ru-RU")} ₽</b>
                </div>
                <div>
                  Минимальные расходы:{" "}
                  <b>{min.toLocaleString("ru-RU")} ₽</b>
                </div>
                <div>
                  Всего за период:{" "}
                  <b>{total.toLocaleString("ru-RU")} ₽</b>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};
