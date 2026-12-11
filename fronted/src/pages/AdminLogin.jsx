import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { apiRequest } from "../services/api";

const AdminLogin = () => {
    const navigate = useNavigate();
    const [form, setForm] = useState({ email: "", password: "" });
    const [status, setStatus] = useState("");
    const [loading, setLoading] = useState(false);

    const submit = async (event) => {
        event.preventDefault();
        setLoading(true);
        setStatus("");
        try {
            const data = await apiRequest("/api/auth/login", {
                method: "POST",
                body: JSON.stringify(form),
            });
            localStorage.setItem("portfolio_admin_token", data.token);
            navigate("/admin/dashboard");
        } catch (error) {
            setStatus(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="admin-page">
            <div className="admin-login">
                <Link className="brand" to="/">ROHIT<span>.DEV</span></Link>
                <h1 style={{ marginTop: 26 }}>Admin Login</h1>
                <p>Sign in to manage portfolio content.</p>
                <form onSubmit={submit}>
                    <input required type="email" placeholder="Admin email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                    <input required type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
                    {status && <div className="form-status error">{status}</div>}
                    <button className="button primary" type="submit" disabled={loading}>{loading ? "Signing in..." : "Sign In"}</button>
                </form>
            </div>
        </main>
    );
};

export default AdminLogin;
