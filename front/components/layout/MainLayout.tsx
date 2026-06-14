import React from "react";
import { useLocation } from "react-router-dom";
import { BottomNav } from "./BottomNav";

interface Props {
  children: React.ReactNode;
}

export const MainLayout: React.FC<Props> = ({ children }) => {
  const location = useLocation();
  const isAuthPage =
    location.pathname.startsWith("/login") ||
    location.pathname.startsWith("/register");

  return (
    <>
      <main className="page">{children}</main>
      {!isAuthPage && <BottomNav />}
    </>
  );
};
