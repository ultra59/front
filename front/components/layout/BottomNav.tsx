import React from "react";
import { NavLink } from "react-router-dom";

const items = [
  { to: "/", label: "Главная" },
  { to: "/accounts", label: "Счета" },
  { to: "/categories", label: "Категории и цели" },
  { to: "/analytics", label: "Аналитика" },
  { to: "/transactions", label: "Транзакции" },
];

export const BottomNav: React.FC = () => {
  return (
    <nav className="bottom-nav">
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            "bottom-nav__item" +
            (isActive ? " bottom-nav__item--active" : "")
          }
        >
          <span>{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
};
