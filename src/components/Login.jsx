import useForm from "../hooks/useForm";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const { values, handleChange } = useForm({ username: "", password: "" });

  const submit = (e) => {
    e.preventDefault();
    const ok = login(values.username, values.password);
    if (!ok) alert("Enter valid credentials");
  };

  return (
    <div className="card" style={{ maxWidth: 420 }}>
      <h2>Student Login</h2>
      <form onSubmit={submit}>
        <div className="row" style={{ flexDirection: "column" }}>
          <label>Username</label>
          <input className="input" name="username" value={values.username} onChange={handleChange} />
        </div>
        <div className="row" style={{ flexDirection: "column", marginTop: 8 }}>
          <label>Password</label>
          <input className="input" type="password" name="password" value={values.password} onChange={handleChange} />
        </div>
        <div style={{ marginTop: 12 }}>
          <button className="btn primary" type="submit">Login</button>
        </div>
      </form>
    </div>
  );
}
