import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import "./App.css";
import SignUpPage from "./features/auth/pages/SignUpPage";
import LoginPage from "./features/auth/pages/LoginPage";
import FragranceListPage from "./features/perfumes/pages/FragranceListPage";
import { getAuthToken } from "./services/authService";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/signup" element={<SignUpPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route element={<RequireAuth />}>
        <Route path="/fragrances" element={<FragranceListPage />} />
      </Route>
    </Routes>
  );
}

export default App;

function RequireAuth() {
  const authed = Boolean(getAuthToken());
  return authed ? <Outlet /> : <Navigate to="/login" replace />;
}
