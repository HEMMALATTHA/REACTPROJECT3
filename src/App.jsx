import { AuthProvider, useAuth } from "./context/AuthContext";
import Login from "./components/Login";
import Exam from "./components/Exam";
import AdminPanel from "./components/AdminPanel";
import "./App.css";

function Header() {
  const { role, setRole, user, logout } = useAuth();
  return (
    <div className="header">
      <div>
        <h1>Online Exam System</h1>
        <div className="role">Role: <strong>{role}</strong>{user ? ` • ${user.username}` : ""}</div>
      </div>
      <div className="row">
        <button className="btn" onClick={() => setRole(role === "student" ? "teacher" : "student")}>
          Switch to {role === "student" ? "Teacher" : "Student"}
        </button>
        {user && <button className="btn danger" onClick={logout}>Logout</button>}
      </div>
    </div>
  );
}

function AppContent() {
  const { role, user } = useAuth();

  return (
    <div className="app">
      <Header />
      {role === "teacher" ? (
        <AdminPanel />
      ) : user ? (
        <Exam />
      ) : (
        <Login />
      )}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
