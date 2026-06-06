import { useState } from 'react'

function shuffleItems(items) {
  const deck = [...items]
  for (let index = deck.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1))
    const current = deck[index]
    deck[index] = deck[swapIndex]
    deck[swapIndex] = current
  }
  return deck
}

export function McqPractice({ questions }) {
  const [deck, setDeck] = useState(() => shuffleItems(questions))
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState(null)
  const completed = index >= deck.length
  const question = completed ? null : deck[index]
  const isCorrect = question ? selected === question.answer : false

  function nextQuestion() {
    setIndex((current) => current + 1)
    setSelected(null)
  }

  function startNewRound() {
    setDeck(shuffleItems(questions))
    setIndex(0)
    setSelected(null)
  }

  function shuffleAgain() {
    startNewRound()
  }

  if (completed) {
    return (
      <section className="practice-card" aria-labelledby="mcq-heading">
        <h3 id="mcq-heading">MCQ</h3>
        <p className="feedback correct">You have completed this round.</p>
        <div className="button-row">
          <button type="button" onClick={startNewRound}>Start another random round</button>
          <button type="button" onClick={shuffleAgain}>Shuffle again</button>
        </div>
      </section>
    )
  }

  return (
    <section className="practice-card" aria-labelledby="mcq-heading">
      <div className="practice-topline">
        <h3 id="mcq-heading">MCQ</h3>
        <span>Question {index + 1} / {deck.length}</span>
      </div>
      <div className="question-item single-question">
        <p>{question.question}</p>
        <div className="option-grid">
          {question.options.map((option) => (
            <button
              className={selected === option ? 'option selected' : 'option'}
              key={option}
              type="button"
              onClick={() => setSelected(option)}
            >
              {option}
            </button>
          ))}
        </div>
        {selected ? (
          <>
            <p className={`feedback ${isCorrect ? 'correct' : 'wrong'}`}>
              {isCorrect ? 'Correct' : `Wrong. Correct answer: ${question.answer}`}
            </p>
            {question.explanation ? <p className="explanation">{question.explanation}</p> : null}
            {question.explanationZh ? <p className="explanation zh-support">{question.explanationZh}</p> : null}
            <button className="secondary-action" type="button" onClick={nextQuestion}>
              Next Question
            </button>
          </>
        ) : null}
        <button className="secondary-action" type="button" onClick={shuffleAgain}>
          Shuffle again
        </button>
      </div>
    </section>
  )
}
