// Simulated API (replace with real backend later)
export async function fetchQuestions() {
  // tiny delay to mimic network
  await new Promise((r) => setTimeout(r, 400));
  return [
    {
      id: "q1",
      text: "Which hook manages local component state?",
      options: ["useEffect", "useState", "useContext", "useRef"],
      answer: 1, // correct index
      durationSec: 25
    },
    {
      id: "q2",
      text: "Which hook is ideal for side effects?",
      options: ["useMemo", "useEffect", "useReducer", "useId"],
      answer: 1,
      durationSec: 20
    },
    {
      id: "q3",
      text: "Which hook shares global state like auth?",
      options: ["useLayoutEffect", "useCallback", "useContext", "useImperativeHandle"],
      answer: 2,
      durationSec: 20
    }
  ];
}
