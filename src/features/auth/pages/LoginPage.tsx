import { LoginForm } from "../components/LoginForm";
import { Link, useNavigate } from "react-router-dom";
import { setAuthToken, setAuthUser } from "../../../services/authService";

export default function LoginPage() {
  const navigate = useNavigate();
  return (
    <div className="auth-page scent-gradient">
      <div className="brand">
        <span className="brand-mark">SniffSense</span>
        <span className="brand-sub">Fragrance Tracker & Suggestions</span>
      </div>
      <p className="subtitle">
        Personalized scent picks by event and place—wear wisely.
      </p>
      <div className="auth-card">
        <LoginForm
          onSuccess={(data?: any) => {
            if (data?.token) setAuthToken(data.token);
            if (data?.user) setAuthUser(data.user);
            navigate("/fragrances", { replace: true });
          }}
        />
        <p
          className="helper-link"
          style={{ textAlign: "center", marginTop: 16 }}
        >
          Need an account? <Link to="/signup">Create one</Link>
        </p>
      </div>
    </div>
  );
}
