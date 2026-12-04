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
    <section className="summary">
      <h2>
        You knew it!! {knownCount} of {question.length}
      </h2>
      {toPractice.length === 0 ? (
        <p>Perfect</p>
      ) : (
        <>
          <p>You need to prectis!!</p>
          <ul>
            {toPractice.map((question) => (
              <li key={question.id}></li>
            ))}
          </ul>
        </>
      )}
      <button onClick={onRestart}>Start again</button>
    </section>
  );
}

export default Resault;
