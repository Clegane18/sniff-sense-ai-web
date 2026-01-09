import { useState } from "react";
import { signup } from "../../../services/authService";

type FormState = {
  username: string;
  password: string;
  confirmPassword: string;
};

type Props = {
  onSuccess?: () => void;
};

export function SignUpForm({ onSuccess }: Props) {
  const [form, setForm] = useState<FormState>({
    username: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
    if (serverError) setServerError(null);
    setSuccess(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);
    setSuccess(null);

    setLoading(true);
    try {
      const res = await signup(form);
      if ((res as any)?.success ?? true) {
        setSuccess(res?.message ?? "Account created successfully.");
        setForm({ username: "", password: "", confirmPassword: "" });
        onSuccess?.();
      } else {
        setServerError(res?.message ?? "Signup failed");
      }
    } catch (err: any) {
      setServerError(err?.message ?? "Unexpected error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 420, margin: "0 auto" }}>
      <h2 style={{ textAlign: "center" }}>Sign Up</h2>
      {serverError && (
        <div
          style={{
            color: "white",
            background: "#c0392b",
            padding: 12,
            borderRadius: 6,
            marginBottom: 12,
          }}
        >
          {serverError}
        </div>
      )}
      {success && (
        <div
          style={{
            color: "white",
            background: "#27ae60",
            padding: 12,
            borderRadius: 6,
            marginBottom: 12,
          }}
        >
          {success}
        </div>
      )}

      <div style={{ marginBottom: 12 }}>
        <label htmlFor="username" style={{ display: "block", marginBottom: 6 }}>
          Username
        </label>
        <input
          id="username"
          name="username"
          type="text"
          value={form.username}
          onChange={handleChange}
          placeholder="Enter username"
          autoComplete="username"
          style={{
            width: "100%",
            padding: 10,
            borderRadius: 6,
            border: "1px solid #ccc",
          }}
        />
        {/* Field errors are handled by backend responses; no local validation */}
      </div>

      <div style={{ marginBottom: 12 }}>
        <label htmlFor="password" style={{ display: "block", marginBottom: 6 }}>
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Enter password"
          autoComplete="new-password"
          style={{
            width: "100%",
            padding: 10,
            borderRadius: 6,
            border: "1px solid #ccc",
          }}
        />
        {/* Field errors are handled by backend responses; no local validation */}
      </div>

      <div style={{ marginBottom: 12 }}>
        <label
          htmlFor="confirmPassword"
          style={{ display: "block", marginBottom: 6 }}
        >
          Confirm Password
        </label>
        <input
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          value={form.confirmPassword}
          onChange={handleChange}
          placeholder="Re-enter password"
          autoComplete="new-password"
          style={{
            width: "100%",
            padding: 10,
            borderRadius: 6,
            border: "1px solid #ccc",
          }}
        />
        {/* Field errors are handled by backend responses; no local validation */}
      </div>

      <button
        type="submit"
        disabled={loading}
        style={{
          width: "100%",
          padding: 12,
          borderRadius: 6,
          border: "none",
          background: loading ? "#95a5a6" : "var(--scent-primary)",
          color: "white",
          cursor: loading ? "not-allowed" : "pointer",
          fontWeight: 600,
        }}
      >
        {loading ? "Signing up…" : "Create Account"}
      </button>
    </form>
  );
}
