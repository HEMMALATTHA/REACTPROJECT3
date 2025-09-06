import { useEffect, useMemo, useState } from "react";
import { fetchQuestions } from "../api/mockApi";
import QuestionCard from "./QuestionCard";
import useForm from "../hooks/useForm";
import { useAuth } from "../context/AuthContext";

/**
 * Exam responsibilities:
 * - Fetch questions on mount (useEffect)
 * - Track current index
 * - Store answers in state (via useForm values object keyed by qid)
 * - Autosave progress to localStorage every 30s (useEffect + setInterval cleanup)
 * - Submit and compute score
 */
export default function Exam() {
  const { user, logout } = useAuth();
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [currentIdx, setCurrentIdx] = useState(0);

  // answers: { [qid]: index }
  const { values: answers, setValues: setAnswers } = useForm({});

  // load saved progress if any
  useEffect(() => {
    const raw = localStorage.getItem("exam-progress");
    if (raw) {
      try {
        const saved = JSON.parse(raw);
        if (saved.answers) setAnswers(saved.answers);
        if (typeof saved.currentIdx === "number") setCurrentIdx(saved.currentIdx);
      } catch {}
    }
  }, [setAnswers]);

  // fetch questions on mount
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const qs = await fetchQuestions();
        if (active) setQuestions(qs);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
  }, []);

  // autosave every 30s
  useEffect(() => {
    const id = setInterval(() => {
      localStorage.setItem("exam-progress", JSON.stringify({ answers, currentIdx }));
      // could call backend save here instead
    }, 30000);
    return () => clearInterval(id);
  }, [answers, currentIdx]);

  const current = questions[currentIdx];

  const total = questions.length;
  const attempted = useMemo(() => Object.keys(answers).length, [answers]);

  const onAnswer = (qid, optIndex) => {
    setAnswers((prev) => ({ ...prev, [qid]: optIndex }));
  };

  const next = () => setCurrentIdx((i) => Math.min(i + 1, total - 1));
  const prev = () => setCurrentIdx((i) => Math.max(i - 1, 0));

  const onTimeUp = () => {
    // move to next unanswered question or next sequential
    if (currentIdx < total - 1) setCurrentIdx((i) => i + 1);
  };

  const submit = () => {
    // compute score
    const s = questions.reduce((acc, q) => acc + ((answers[q.id] === q.answer) ? 1 : 0), 0);
    setScore(s);
    setSubmitted(true);
    // clear saved progress on submit
    localStorage.removeItem("exam-progress");
  };

  if (!user) return null;
  if (loading) return <div className="card">Loading questions…</div>;

  if (submitted) {
    return (
      <div className="card">
        <h2>✅ Submitted!</h2>
        <p><strong>Score:</strong> {score} / {total}</p>
        <p><strong>Attempted:</strong> {attempted} / {total}</p>
        <div style={{ marginTop: 12 }} className="row">
          <button className="btn" onClick={logout}>Logout</button>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="grid">
        <div className="card">
          <div className="row" style={{ justifyContent: "space-between" }}>
            <div><strong>Student:</strong> {user.username}</div>
            <div className="badge">Question {currentIdx + 1} / {total}</div>
          </div>
          <hr />
          {current && (
            <QuestionCard
              question={current}
              initialAnswer={answers[current.id]}
              onAnswer={onAnswer}
              onTimeUp={onTimeUp}
            />
          )}
          <div className="row" style={{ justifyContent: "space-between" }}>
            <button className="btn" onClick={prev} disabled={currentIdx === 0}>Previous</button>
            <div className="row">
              <button className="btn" onClick={next} disabled={currentIdx === total - 1}>Next</button>
              <button className="btn primary" onClick={submit}>Submit</button>
            </div>
          </div>
        </div>

        <div className="card">
          <h3>Answer Sheet</h3>
          {questions.map((q, i) => (
            <div key={q.id} className="row" style={{ justifyContent: "space-between" }}>
              <span>Q{i + 1}</span>
              <span>{answers[q.id] !== undefined ? `Option ${answers[q.id] + 1}` : "—"}</span>
              <button className="btn" onClick={() => setCurrentIdx(i)}>Go</button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
