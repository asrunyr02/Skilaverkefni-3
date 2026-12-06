import type { Question } from "../Question";

type QuizListProps = {
  quiz: Question;
  answer: boolean | null;
  selected: number | null;
  isAnswered: boolean;
  onSelectedAnswers: (index: number) => void;
};

export default function QuizList({
  quiz,
  answer,
  selected,
  isAnswered,
  onSelectedAnswers,
}: QuizListProps) {
  let wrapperClass = "Questions";
  if (answer === true) wrapperClass += " known";
  if (answer === false) wrapperClass += " unknown";

  return (
    <div className={wrapperClass}>
      <h2>{quiz.question}</h2>

      <div className="options">
        {quiz.options.map((option, i) => {
          const isChosen = i === selected;
          const isCorrectAnswer = i === quiz.correctIndex;
          const isWrongChoice = isAnswered && isChosen && !isCorrectAnswer;
          const showCorrect = isAnswered && isCorrectAnswer;

          const classes = [
            "option-btn",
            isChosen ? "chosen" : "",
            showCorrect ? "correct" : "",
            isWrongChoice ? "wrong" : "",
          ]
            .filter(Boolean)
            .join(" ");

          return (
            <button
              key={i}
              type="button"
              onClick={() => onSelectedAnswers(i)}
              disabled={isAnswered}
              className={classes}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}
