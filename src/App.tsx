import { useState } from "react";
import "./App.css";
import StartScreen from "./components/StartScreen";
import { question } from "./Question";
import Resault from "./components/Resault";
import QuizList from "./components/QuizList";

type Screen = "start" | "questions" | "done";

function App() {
  const [screen, setScreen] = useState<Screen>("start");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const isAnswered = answers.length > index;
  const currentAnswer = isAnswered ? answers[index] : null;
  const isLast = index === question.length - 1;
  const [selected, setSelected] = useState<number | null>(null);
  const currentQuestion = question[index];

  function handleAnswer(answerIndex: number) {
    if (isAnswered) return;

    setSelected(answerIndex);

    const isCorrect = answerIndex === currentQuestion.correctIndex;
    setAnswers((prev) => {
      const update = [...prev];
      update[index] = isCorrect;
      return update;
    });
  }
  function handleNext() {
    if (isLast) {
      setScreen("done");
      return;
    }
    setIndex(index + 1);
    setSelected(null);
  }

  function handleRestart() {
    setIndex(0);
    setSelected(null);
    setAnswers([]);
    setScreen("start");
  }

  return (
    <main>
      <h1>2026 formula 1 quiz</h1>
      {screen === "start" && (
        <StartScreen
          total={question.length}
          onStart={() => setScreen("questions")}
        />
      )}
      {screen === "questions" && (
        <section>
          <p className="progress">
            Slide {index + 1} of {question.length}
          </p>

          <QuizList
            quiz={currentQuestion}
            answer={currentAnswer}
            selected={selected}
            isAnswered={isAnswered}
            onSelectedAnswers={handleAnswer}
          />

          <button className="next" onClick={handleNext} disabled={!isAnswered}>
            {isLast ? "Resault" : "Next Question"}
          </button>
        </section>
      )}

      {screen === "done" && (
        <Resault
          question={question}
          answer={answers}
          onRestart={handleRestart}
        />
      )}
    </main>
  );
}

export default App;
