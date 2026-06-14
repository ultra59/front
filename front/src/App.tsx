import React from "react";
import { AppRouter } from "./router";
import { MainLayout } from "./components/layout/MainLayout";

export const App: React.FC = () => {
  return (
    <div className="app-root">
      <MainLayout>
        <AppRouter />
      </MainLayout>
    </div>
  );
};
