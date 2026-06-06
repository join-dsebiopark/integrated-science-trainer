import { useState } from 'react'
import { FillInPractice } from './FillInPractice'
import { McqPractice } from './McqPractice'
import { TrueFalsePractice } from './TrueFalsePractice'

const practiceTypes = [
  { id: 'fillIn', label: 'Key Sentence Fill-in' },
  { id: 'trueFalse', label: 'True / False' },
  { id: 'mcq', label: 'MCQ' },
]

export function ConceptPractice({ practice }) {
  const [selectedType, setSelectedType] = useState(null)

  if (!selectedType) {
    return (
      <section className="panel" aria-labelledby="practice-heading">
        <div className="section-heading">
          <p className="eyebrow">Concept Practice</p>
          <h2 id="practice-heading">Choose a practice type</h2>
        </div>
        <div className="selector-grid">
          {practiceTypes.map((type) => (
            <button key={type.id} type="button" onClick={() => setSelectedType(type.id)}>
              {type.label}
            </button>
          ))}
        </div>
      </section>
    )
  }

  return (
    <section className="panel" aria-label="Concept practice">
      <button className="secondary-action top-action" type="button" onClick={() => setSelectedType(null)}>
        Back to practice types
      </button>
      {selectedType === 'fillIn' ? <FillInPractice questions={practice.fillIn} /> : null}
      {selectedType === 'trueFalse' ? <TrueFalsePractice questions={practice.trueFalse} /> : null}
      {selectedType === 'mcq' ? <McqPractice questions={practice.mcq} /> : null}
    </section>
  )
}
