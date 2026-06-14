import React from "react";

export const DashboardPage: React.FC = () => {
  return (
    <>
      <h1 className="page-title">Главная</h1>

      <div className="grid-2" style={{ marginBottom: 16 }}>
        <div className="card">
          <div style={{ fontSize: 13, color: "#6b7280" }}>Общий баланс</div>
          <div style={{ fontSize: 28, fontWeight: 700, marginTop: 4 }}>
            1 000 000 ₽
          </div>
          <div style={{ fontSize: 13, color: "#6b7280", marginTop: 4 }}>
            Все счета
          </div>
        </div>

        <div className="card">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 8,
            }}
          >
            <div>
              <div style={{ fontSize: 13, color: "#6b7280" }}>
                Доходы за месяц
              </div>
              <div
                style={{ fontSize: 20, fontWeight: 600, marginTop: 4 }}
              >
                +145 000 ₽
              </div>
            </div>
            <div style={{ fontSize: 13, color: "#16a34a" }}>↑ 12%</div>
          </div>

          <div
            style={{
              marginTop: 12,
              borderTop: "1px solid #e5e7eb",
              paddingTop: 8,
            }}
          >
            <div style={{ fontSize: 13, color: "#6b7280" }}>
              Расходы за месяц
            </div>
            <div
              style={{ fontSize: 20, fontWeight: 600, marginTop: 4 }}
            >
              -87 000 ₽
            </div>
            <div style={{ fontSize: 13, color: "#dc2626" }}>↓ 8%</div>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 8,
          }}
        >
          <div style={{ fontSize: 13, color: "#6b7280" }}>
            План расходов на месяц
          </div>
          <div style={{ fontSize: 13, color: "#6b7280" }}>87%</div>
        </div>
        <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 4 }}>
          87 000 / 100 000 ₽
        </div>
        <div
          style={{
            width: "100%",
            height: 8,
            borderRadius: 999,
            background: "#e5e7eb",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: "87%",
              height: "100%",
              background: "#2563eb",
            }}
          />
        </div>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 8,
          }}
        >
          <div style={{ fontSize: 15, fontWeight: 600 }}>Мои счета</div>
          <button className="btn btn--secondary">Все счета</button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {["Текущий зарплатный счёт", "Накопительный счёт", "Карта"].map(
            (name, idx) => (
              <div
                key={idx}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "8px 0",
                  borderBottom:
                    idx === 2 ? "none" : "1px solid #e5e7eb",
                }}
              >
                <div>
                  <div style={{ fontSize: 14, fontWeight: 500 }}>
                    {name}
                  </div>
                  <div
                    style={{ fontSize: 12, color: "#6b7280", marginTop: 2 }}
                  >
                    Банк 1 • 1234
                  </div>
                </div>
                <div style={{ fontSize: 16, fontWeight: 600 }}>
                  1 000 000 ₽
                </div>
              </div>
            )
          )}
        </div>
      </div>

      <div className="card">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 8,
          }}
        >
          <div style={{ fontSize: 15, fontWeight: 600 }}>
            Последние транзакции
          </div>
          <button className="btn btn--secondary">Все</button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 14,
            }}
          >
            <div>
              <div>Продукты</div>
              <div style={{ fontSize: 12, color: "#6b7280" }}>
                Сегодня • Тинькофф
              </div>
            </div>
            <div style={{ color: "#dc2626", fontWeight: 600 }}>
              -1 460 ₽
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 14,
            }}
          >
            <div>
              <div>Зарплата</div>
              <div style={{ fontSize: 12, color: "#6b7280" }}>
                Сегодня • Тинькофф
              </div>
            </div>
            <div style={{ color: "#16a34a", fontWeight: 600 }}>
              +70 000 ₽
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
