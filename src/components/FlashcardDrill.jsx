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

export function FlashcardDrill({ vocabulary }) {
  const drillVocabulary = vocabulary.filter((item) => item.level !== 'passive')
  const [deck, setDeck] = useState(() => shuffleItems(drillVocabulary))
  const [index, setIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const completed = index >= deck.length
  const card = completed ? null : deck[index]
  const english = card ? card.english || card.term : ''
  const chinese = card ? card.chinese || card.zh : ''

  function startNewRound() {
    setDeck(shuffleItems(drillVocabulary))
    setIndex(0)
    setRevealed(false)
  }

  function shuffleAgain() {
    startNewRound()
  }

  function nextCard() {
    setIndex((current) => current + 1)
    setRevealed(false)
  }

  if (completed) {
    return (
      <section className="practice-card" aria-labelledby="flashcard-heading">
        <h3 id="flashcard-heading">Flashcard Mode</h3>
        <p className="feedback correct">You have completed this round.</p>
        <div className="button-row">
          <button type="button" onClick={startNewRound}>Start another random round</button>
          <button type="button" onClick={shuffleAgain}>Shuffle again</button>
        </div>
      </section>
    )
  }

  return (
    <section className="practice-card" aria-labelledby="flashcard-heading">
      <div className="practice-topline">
        <h3 id="flashcard-heading">Flashcard Mode</h3>
        <span>Word {index + 1} / {deck.length}</span>
      </div>
      <div className="flashcard">
        <span className="prompt">What is the English term for:</span>
        <span className="flashcard-zh">{chinese}</span>
        {revealed ? <span className="flashcard-term">{english}</span> : null}
        {revealed && card.spellingHelp ? <span>Spelling help: {card.spellingHelp}</span> : null}
      </div>
      <div className="button-row">
        <button type="button" onClick={() => setRevealed((value) => !value)}>
          {revealed ? 'Hide answer' : 'Show answer'}
        </button>
        <button type="button" onClick={nextCard}>Next</button>
        <button type="button" onClick={shuffleAgain}>Shuffle again</button>
      </div>
    </section>
  )
}
