import { useAuth } from "../context/AuthContext";
import { fetchQuestions } from "../api/mockApi";
import { useEffect, useState } from "react";

/**
 * Teacher view (role = teacher):
 * - Preview questions (fetched via useEffect)
 * - Switch role back to student to take exam
 */
export default function AdminPanel() {
  const { setRole } = useAuth();
  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    let active = true;
    (async () => {
      const qs = await fetchQuestions();
      if (active) setQuestions(qs);
    })();
    return () => { active = false; };
  }, []);

  return (
    <div className="card">
      <h2>Teacher / Admin</h2>
      <p>Preview of questions loaded dynamically:</p>
      <ul>
        {questions.map((q, i) => (
          <li key={q.id} style={{ margin: "8px 0" }}>
            <strong>Q{i + 1}:</strong> {q.text} <span className="badge">{q.durationSec}s</span>
          </li>
        ))}
      </ul>
      <hr />
      <button className="btn primary" onClick={() => setRole("student")}>Switch to Student</button>
    </div>
  );
}
