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

export function TrueFalsePractice({ questions }) {
  const [deck, setDeck] = useState(() => shuffleItems(questions))
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState(undefined)
  const completed = index >= deck.length
  const question = completed ? null : deck[index]
  const isAnswered = selected !== undefined
  const isCorrect = question ? selected === question.answer : false

  function nextQuestion() {
    setIndex((current) => current + 1)
    setSelected(undefined)
  }

  function startNewRound() {
    setDeck(shuffleItems(questions))
    setIndex(0)
    setSelected(undefined)
  }

  function shuffleAgain() {
    startNewRound()
  }

  if (completed) {
    return (
      <section className="practice-card" aria-labelledby="tf-heading">
        <h3 id="tf-heading">True / False</h3>
        <p className="feedback correct">You have completed this round.</p>
        <div className="button-row">
          <button type="button" onClick={startNewRound}>Start another random round</button>
          <button type="button" onClick={shuffleAgain}>Shuffle again</button>
        </div>
      </section>
    )
  }

  return (
    <section className="practice-card" aria-labelledby="tf-heading">
      <div className="practice-topline">
        <h3 id="tf-heading">True / False</h3>
        <span>Question {index + 1} / {deck.length}</span>
      </div>
      <div className="question-item single-question">
        <p>{question.statement}</p>
        <div className="button-row">
          <button type="button" onClick={() => setSelected(true)}>
            True
          </button>
          <button type="button" onClick={() => setSelected(false)}>
            False
          </button>
        </div>
        {isAnswered ? (
          <>
            <p className={`feedback ${isCorrect ? 'correct' : 'wrong'}`}>
              {isCorrect ? 'Correct' : 'Wrong'}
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
