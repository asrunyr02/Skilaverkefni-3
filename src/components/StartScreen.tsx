type StartScreenProps = {
  total: number;
  onStart: () => void;
};

function StartScreen({ total, onStart }: StartScreenProps) {
  return (
    <section className="start">
      <p className="muted">{total} Questions</p>
      <p>Here is a little quiz about the 2026 formula 1 season</p>
      <p>Click the start button when ever your ready</p>

      <button onClick={onStart}>Start</button>
    </section>
  );
}

export default StartScreen;
