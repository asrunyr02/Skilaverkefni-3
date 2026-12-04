import { useState } from "react";
import "./App.css";
import StartScreen from "./components/StartScreen";
import { question } from "./Question";
import Resault from "./components/Resault";
import QuizList from "./components/quizList";
import { Sliders } from "lucide-react";

type Screen = "start" | "questions" | "done";

function App() {
  const [screen, setScreen] = useState<Screen>("start");
  const [index, setIndex] = useState(0);
  const questions = question[index];
  const [answers, setAnswers] = useState<boolean[]>([]);
  const isAnswered = answers.length > index;
  const currentAnswer = isAnswered ? answers[index] : null;
  const isLast = index === question.length;
  const [Show, showAnswer] = useState(false);

  function handleAnswer(know: boolean) {
    if (isAnswered) return;
    setAnswers([...answers, know]);
  }

  function handleNext() {
    if (isLast) {
      setScreen("done");
      return;
    }
    setIndex(index + 1);
  }

  function handleRestart() {
    setIndex(0);
    setAnswers([]);
    setScreen("start");
  }

  return (
    <main>
      <h1>Questions</h1>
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
            quiz={questions}
            slide={Sliders}
            answer={currentAnswer}
            Show={() => showAnswer(!answers)}
          />

          <button className="Answer" onClick={() => handleAnswer(false)}>
            {Show ? "Answer" : "Answer"}
          </button>

          <button className="next" onClick={handleNext} disabled={!isAnswered}>
            {isLast ? "Resaults" : "Next Question"}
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
