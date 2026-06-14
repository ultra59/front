import React, { useEffect, useState } from "react";
import { categoriesApi, Category } from "../../api/categories";

export const CategoriesPage: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data = await categoriesApi.getAll();
      setCategories(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <>
      <h1 className="page-title">Категории и цели</h1>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 12,
        }}
      >
        <div style={{ fontSize: 14, color: "#6b7280" }}>
          Лимиты и прогресс по категориям
        </div>
        <button className="btn">Добавить категорию +</button>
      </div>

      <div className="card">
        {loading ? (
          <div>Загрузка категорий...</div>
        ) : categories.length === 0 ? (
          <div style={{ fontSize: 14, color: "#6b7280" }}>
            Категории пока не настроены.
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 12,
            }}
          >
            {categories.map((cat) => {
              const percent =
                cat.limit > 0 ? Math.min(100, (cat.spent / cat.limit) * 100) : 0;
              return (
                <div
                  key={cat.id}
                  style={{
                    borderRadius: 12,
                    padding: 12,
                    background: "#f9fafb",
                    border: "1px solid #e5e7eb",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: 4,
                    }}
                  >
                    <div style={{ fontSize: 14, fontWeight: 500 }}>
                      {cat.name}
                    </div>
                    <div style={{ fontSize: 13, color: "#6b7280" }}>
                      {percent.toFixed(0)}%
                    </div>
                  </div>
                  <div
                    style={{
                      fontSize: 13,
                      color: "#4b5563",
                      marginBottom: 6,
                    }}
                  >
                    {cat.spent.toLocaleString("ru-RU")} /{" "}
                    {cat.limit.toLocaleString("ru-RU")} ₽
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
                        width: `${percent}%`,
                        height: "100%",
                        background:
                          percent >= 100 ? "#dc2626" : "#2563eb",
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
};
