import type { Question } from "../Question";

type ResaultProp = {
  question: Question[];
  answer: boolean[];
  onRestart: () => void;
};

function Resault({ question, answer, onRestart }: ResaultProp) {
  const knownCount = answer.filter((knew) => knew).length;
  const toPractice = question.filter((_, i) => !answer[i]);

  return (
    <section className="resault">
      <h2>
        You knew it!! {knownCount} of {question.length}
      </h2>
      {toPractice.length === 0 ? (
        <p>Perfect</p>
      ) : (
        <>
          <p>You need to practice!!</p>
          <ul>
            {toPractice.map((question, q) => (
              <li key={question.id && q}>
                <strong>{question.question}</strong>
                <br />
                <span>
                  Correct answer: {question.options[question.correctIndex]}
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
      <button onClick={onRestart}>Start again</button>
    </section>
  );
}

export default Resault;
