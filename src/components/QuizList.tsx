import type { Question } from "../Question";

type quizListProps = {
  quiz: Question;
  slide: boolean;
  answer: boolean | null;
  Show: () => void;
};

function quizList({ quiz, slide, answer, Show }: quizListProps) {
  let classname = "Questions";
  if (answer === true) classname += "known";
  if (answer === false) classname += "unknown";
  return (
    <div className="quiz">
      <p className="Slide">{slide ? "options" : "Question"}</p>
      <p className="text">{slide ? quiz.options : quiz.correctIndex}</p>
      <button className="show" onClick={Show}></button>
    </div>
  );
}

export default quizList;
