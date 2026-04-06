import { useEffect, useState } from "react";
import axios from "axios";

export default function Quiz() {

  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [time, setTime] = useState(300);
  const [loading, setLoading] = useState(true);
  const [showResult, setShowResult] = useState(false);
  const [subject, setSubject] = useState("History");
  const [explanations, setExplanations] = useState({});

  // Fetch questions
  useEffect(() => {
    setLoading(true);

    axios.get(`http://localhost:5000/api/quiz?subject=${subject}`)
      .then(res => {
        setQuestions(res.data);
        setCurrent(0);
        setAnswers({});
        setExplanations({});
        setLoading(false);
      })
      .catch(() => setLoading(false));

  }, [subject]);

  // Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          setShowResult(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const selectAnswer = (option) => {
    setAnswers({ ...answers, [current]: option });
  };

  const submitTest = () => {
    setShowResult(true);
  };

  const getExplanation = async (q, index) => {
    try {
      const res = await axios.post("http://localhost:5000/api/explain", {
        question: q.question,
        answer: q.answer
      });

      setExplanations({
        ...explanations,
        [index]: res.data.explanation
      });

    } catch {
      alert("Failed to get explanation");
    }
  };

  if (loading) return <h2>Loading...</h2>;
  if (!questions.length) return <h2>No Questions Found</h2>;

  // 🎯 RESULT SCREEN
  if (showResult) {
    let score = 0;

    questions.forEach((q, i) => {
      if (answers[i] === q.answer) score++;
    });

    const accuracy = Math.round((score / questions.length) * 100);

    return (
      <div style={{ padding: "20px" }}>
        <h2>Score: {score} / {questions.length}</h2>
        <h3>Accuracy: {accuracy}%</h3>

        {questions.map((q, i) => (
          <div key={i} style={{
            marginBottom: "25px",
            borderBottom: "1px solid gray",
            paddingBottom: "10px"
          }}>
            
            <h3>Q{i + 1}: {q.question}</h3>

            <p>
              Your Answer:{" "}
              <span style={{
                color: answers[i] === q.answer ? "green" : "red",
                fontWeight: "bold"
              }}>
                {answers[i] || "Not Attempted"}
              </span>
            </p>

            <p>
              Correct Answer:{" "}
              <span style={{ color: "green", fontWeight: "bold" }}>
                {q.answer}
              </span>
            </p>

            <p>
              Status:{" "}
              {answers[i]
                ? (answers[i] === q.answer ? "✅ Correct" : "❌ Wrong")
                : "⚪ Not Attempted"}
            </p>

            <button onClick={() => getExplanation(q, i)}>
              View Explanation
            </button>

            {explanations[i] && (
              <div style={{
                marginTop: "10px",
                padding: "10px",
                background: "#eef",
                borderRadius: "5px"
              }}>
                {explanations[i]}
              </div>
            )}

          </div>
        ))}
      </div>
    );
  }

  const q = questions[current];

  return (
    <div style={{ padding: "20px" }}>

      <select onChange={(e) => setSubject(e.target.value)}>
        <option>History</option>
        <option>Geography</option>
        <option>Economics</option>
        <option>Political Science</option>
        <option>English</option>
        <option>General Aptitude</option>
      </select>

      <br /><br />

      <h2>
        Time Left: {Math.floor(time / 60)}:
        {time % 60 < 10 ? "0" : ""}
        {time % 60}
      </h2>

      <h3>Q{current + 1}: {q.question}</h3>

      {q.options.map((opt, i) => (
        <div key={i}>
          <button
            style={{
              margin: "5px",
              background: answers[current] === opt ? "lightgreen" : ""
            }}
            onClick={() => selectAnswer(opt)}
          >
            {opt}
          </button>
        </div>
      ))}

      <br />

      <button disabled={current === 0} onClick={() => setCurrent(current - 1)}>
        Previous
      </button>

      <button
        disabled={current === questions.length - 1}
        onClick={() => setCurrent(current + 1)}
      >
        Next
      </button>

      <br /><br />

      <button onClick={submitTest}>
        Submit Test
      </button>

    </div>
  );
}