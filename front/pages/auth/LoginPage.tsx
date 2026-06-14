import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { authApi } from "../../api/auth";
import { useAuth } from "../../hooks/useAuth";

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("example@gmail.com");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await authApi.login({ email, password });
      login(res.token, res.user);
      navigate("/");
    } catch (err) {
      setError("Неверная почта или пароль");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card" style={{ maxWidth: 420, margin: "32px auto" }}>
      <h1 className="page-title" style={{ marginBottom: 8 }}>
        Добро пожаловать!
      </h1>
      <p style={{ marginBottom: 16, fontSize: 14, color: "#6b7280" }}>
        Рады видеть тебя снова.
      </p>

      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <button className="btn" style={{ flex: 1 }}>
          Войти
        </button>
        <Link to="/register" style={{ flex: 1 }}>
          <button className="btn btn--secondary" style={{ width: "100%" }}>
            Создать аккаунт
          </button>
        </Link>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Почта</label>
          <input
            className="input"
            type="email"
            value={email}
            placeholder="example@gmail.com"
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Пароль</label>
          <input
            className="input"
            type="password"
            value={password}
            placeholder="********"
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 16,
            fontSize: 13,
          }}
        >
          <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
            />
            Запомнить меня
          </label>
          <button
            type="button"
            style={{
              border: "none",
              background: "transparent",
              color: "#2563eb",
              cursor: "pointer",
            }}
          >
            Забыли пароль?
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

        <button className="btn" type="submit" disabled={loading}>
          {loading ? "Вход..." : "Войти"}
        </button>
      </form>

      <p style={{ marginTop: 16, fontSize: 13 }}>
        У вас нет аккаунта?{" "}
        <Link to="/register" style={{ color: "#2563eb" }}>
          Зарегистрироваться
        </Link>
      </p>
    </div>
  );
};
