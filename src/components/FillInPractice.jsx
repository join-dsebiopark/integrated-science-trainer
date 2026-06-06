import { useState } from 'react'
import { checkSpellingAnswer } from '../utils/answerCheck'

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

export function FillInPractice({ questions }) {
  const [deck, setDeck] = useState(() => shuffleItems(questions))
  const [index, setIndex] = useState(0)
  const [input, setInput] = useState('')
  const [feedback, setFeedback] = useState(null)
  const completed = index >= deck.length
  const question = completed ? null : deck[index]

  function updateAnswer(value) {
    setInput(value)
    setFeedback(null)
  }

  function checkAnswer() {
    setFeedback(checkSpellingAnswer(input, question.answer))
  }

  function nextQuestion() {
    setIndex((current) => current + 1)
    setInput('')
    setFeedback(null)
  }

  function startNewRound() {
    setDeck(shuffleItems(questions))
    setIndex(0)
    setInput('')
    setFeedback(null)
  }

  function shuffleAgain() {
    startNewRound()
  }

  if (completed) {
    return (
      <section className="practice-card" aria-labelledby="fill-heading">
        <h3 id="fill-heading">Key Sentence Fill-in</h3>
        <p className="feedback correct">You have completed this round.</p>
        <div className="button-row">
          <button type="button" onClick={startNewRound}>Start another random round</button>
          <button type="button" onClick={shuffleAgain}>Shuffle again</button>
        </div>
      </section>
    )
  }

  return (
    <section className="practice-card" aria-labelledby="fill-heading">
      <div className="practice-topline">
        <h3 id="fill-heading">Key Sentence Fill-in</h3>
        <span>Question {index + 1} / {deck.length}</span>
      </div>
      <div className="question-item single-question">
        <label htmlFor="fill-in-current">{question.prompt}</label>
        <input
          aria-label={`Answer for ${question.prompt}`}
          id="fill-in-current"
          type="text"
          value={input}
          onChange={(event) => updateAnswer(event.target.value)}
        />
        <button type="button" onClick={checkAnswer}>
          Check Answer
        </button>
        {feedback ? <span className={`feedback ${feedback.status}`}>{feedback.message}</span> : null}
        {feedback && question.explanation ? <p className="explanation">{question.explanation}</p> : null}
        {feedback ? (
          <button className="secondary-action" type="button" onClick={nextQuestion}>
            Next Question
          </button>
        ) : null}
        <button className="secondary-action" type="button" onClick={shuffleAgain}>
          Shuffle again
        </button>
      </div>
    </section>
  )
}
