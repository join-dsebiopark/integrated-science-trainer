import { useState } from 'react'
import { FlashcardDrill } from './FlashcardDrill'
import { SpellingDrill } from './SpellingDrill'

const drillModes = [
  { id: 'flashcard', label: 'Flashcard Mode' },
  { id: 'spelling', label: 'Type Spelling Mode' },
]

export function VocabularyDrill({ vocabulary }) {
  const [selectedMode, setSelectedMode] = useState(null)

  if (!selectedMode) {
    return (
      <section className="panel" aria-labelledby="vocab-drill-heading">
        <div className="section-heading">
          <p className="eyebrow">Vocabulary Drill</p>
          <h2 id="vocab-drill-heading">Choose a drill mode</h2>
        </div>
        <div className="selector-grid">
          {drillModes.map((mode) => (
            <button key={mode.id} type="button" onClick={() => setSelectedMode(mode.id)}>
              {mode.label}
            </button>
          ))}
        </div>
      </section>
    )
  }

  return (
    <section className="panel" aria-label="Vocabulary drill">
      <button className="secondary-action top-action" type="button" onClick={() => setSelectedMode(null)}>
        Back to modes
      </button>
      {selectedMode === 'flashcard' ? <FlashcardDrill vocabulary={vocabulary} /> : null}
      {selectedMode === 'spelling' ? <SpellingDrill vocabulary={vocabulary} /> : null}
    </section>
  )
}
