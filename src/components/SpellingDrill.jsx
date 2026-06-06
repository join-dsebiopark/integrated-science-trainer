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

function checkAcceptedAnswer(input, item) {
  const answers = item.acceptedAnswers || [item.english || item.term]
  const results = answers.map((answer) => checkSpellingAnswer(input, answer))
  return (
    results.find((result) => result.status === 'correct') ||
    results.find((result) => result.status === 'almost') ||
    results[0]
  )
}

export function SpellingDrill({ vocabulary }) {
  const hasLevels = vocabulary.some((item) => item.level)
  const drillVocabulary = hasLevels ? vocabulary.filter((item) => item.level === 'spell') : vocabulary
  const [deck, setDeck] = useState(() => shuffleItems(drillVocabulary))
  const [index, setIndex] = useState(0)
  const [input, setInput] = useState('')
  const [feedback, setFeedback] = useState(null)
  const [showHint, setShowHint] = useState(false)
  const completed = index >= deck.length
  const item = completed ? null : deck[index]
  const chinese = item ? item.chinese || item.zh : ''

  function checkAnswer(event) {
    event.preventDefault()
    setFeedback(checkAcceptedAnswer(input, item))
  }

  function updateInput(value) {
    setInput(value)
    setFeedback(null)
  }

  function nextWord() {
    setIndex((current) => current + 1)
    setInput('')
    setFeedback(null)
    setShowHint(false)
  }

  function startNewRound() {
    setDeck(shuffleItems(drillVocabulary))
    setIndex(0)
    setInput('')
    setFeedback(null)
    setShowHint(false)
  }

  function shuffleAgain() {
    startNewRound()
  }

  if (completed) {
    return (
      <section className="practice-card" aria-labelledby="spelling-heading">
        <h3 id="spelling-heading">Type Spelling Mode</h3>
        <p className="feedback correct">You have completed this round.</p>
        <div className="button-row">
          <button type="button" onClick={startNewRound}>Start another random round</button>
          <button type="button" onClick={shuffleAgain}>Shuffle again</button>
        </div>
      </section>
    )
  }

  return (
    <section className="practice-card" aria-labelledby="spelling-heading">
      <div className="practice-topline">
        <h3 id="spelling-heading">Type Spelling Mode</h3>
        <span>Word {index + 1} / {deck.length}</span>
      </div>
      <div className="question-item single-question">
        <span className="prompt">中文提示</span>
        <strong className="flashcard-zh">{chinese}</strong>
      </div>
      <form className="answer-form" onSubmit={checkAnswer}>
        <input
          aria-label="Type the English term"
          autoComplete="off"
          placeholder="Type the English term"
          type="text"
          value={input}
          onChange={(event) => updateInput(event.target.value)}
        />
        <div className="button-row">
          <button type="submit">Check Answer</button>
          <button type="button" onClick={() => setShowHint((value) => !value)}>
            {showHint ? 'Hide hint' : 'Show hint'}
          </button>
          <button type="button" onClick={nextWord}>Next word</button>
          <button type="button" onClick={shuffleAgain}>Shuffle again</button>
        </div>
      </form>
      {showHint ? <p className="explanation">Hint: {item.spellingHelp || '-'}</p> : null}
      {feedback ? <p className={`feedback ${feedback.status}`}>{feedback.message}</p> : null}
      <p className="prompt">Topic: {item.topic || 'Chapter overview'}</p>
    </section>
  )
}
