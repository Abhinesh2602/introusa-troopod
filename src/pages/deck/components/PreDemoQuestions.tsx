const questions = [
  "What is your current monthly ad spend?",
  "What is your current MRR?",
  "How many sessions did you have in the last 30 days, and what was your conversion rate?",
  "What is your primary goal for the next 3 months?",
];

export function DeckPreDemoQuestions() {
  return (
    <div className="mx-auto max-w-4xl">
      <h2 className="text-center text-2xl font-extrabold md:text-3xl">
        Before we start the demo, a few quick questions
      </h2>

      <div className="mt-6 grid gap-3">
        {questions.map((question, index) => (
          <article
            key={question}
            className="rounded-xl border border-border bg-background/70 px-4 py-3 text-sm md:text-base"
          >
            <span className="font-semibold text-primary">{index + 1}. </span>
            <span>{question}</span>
          </article>
        ))}
      </div>
    </div>
  );
}
