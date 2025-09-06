import { useEffect, useMemo, useState } from "react";
import useForm from "../hooks/useForm";

/**
 * Handles:
 * - Per-question countdown with cleanup
 * - Selecting an answer (via useForm)
 * - Auto-advance on time up
 */
export default function QuestionCard({
  question,                 // {id, text, options, durationSec}
  initialAnswer,            // existing selected option index or undefined
  onAnswer,                 // (qid, optionIndex) => void
  onTimeUp,                 // () => void
}) {
  const [timeLeft, setTimeLeft] = useState(question.durationSec ?? 30);
  const { values, setValues, handleChange } = useForm({ answer: initialAnswer ?? "" });

  // initialize existing answer when switching between questions
  useEffect(() => { setValues({ answer: initialAnswer ?? "" }); }, [initialAnswer, setValues]);

  // countdown with cleanup
  useEffect(() => {
    setTimeLeft(question.durationSec ?? 30);
    const id = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(id);
          onTimeUp();
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [question.id]); // restart timer when question changes

  // report answer upward whenever changed
  useEffect(() => {
    if (values.answer !== "") onAnswer(question.id, Number(values.answer));
  }, [values.answer, question.id, onAnswer]);

  const progress = useMemo(() => {
    const total = question.durationSec ?? 30;
    return ((total - timeLeft) / total) * 100;
  }, [timeLeft, question.durationSec]);

  return (
    <div className="card">
      <div className="row" style={{ justifyContent: "space-between" }}>
        <h3>{question.text}</h3>
        <div className="badge"><span className="timer">⏱ {timeLeft}s</span></div>
      </div>
      <div className="progress" aria-label="time remaining"><div style={{ width: `${progress}%` }} /></div>
      <div style={{ marginTop: 8 }}>
        {question.options.map((opt, idx) => (
          <label key={idx} className="option">
            <input
              type="radio"
              name="answer"
              value={idx}
              checked={String(values.answer) === String(idx)}
              onChange={handleChange}
            />
            <span>{opt}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
