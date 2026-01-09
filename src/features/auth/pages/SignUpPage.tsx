import { SignUpForm } from "../components/SignUpForm";
import { Link } from "react-router-dom";

export default function SignUpPage() {
  return (
    <div className="auth-page scent-gradient">
      <div className="brand">
        <span className="brand-mark">SniffSense</span>
        <span className="brand-sub">Fragrance Tracker & Suggestions</span>
      </div>
      <p className="subtitle">
        Smart scent suggestions by event, place, and usage—avoid over‑wearing.
      </p>

      <div className="auth-card">
        <SignUpForm />
        <p
          className="helper-link"
          style={{ textAlign: "center", marginTop: 16 }}
        >
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </div>
    </div>
  );
}
