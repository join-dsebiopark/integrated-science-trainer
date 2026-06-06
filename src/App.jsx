import { useMemo, useState } from 'react'
import './App.css'
import { ChapterSelector } from './components/ChapterSelector'
import { ConceptPractice } from './components/ConceptPractice'
import { NotesViewer } from './components/NotesViewer'
import { VocabularyDrill } from './components/VocabularyDrill'
import { chapters } from './data/chapters'

const modes = [
  { id: 'notes', label: 'Notes Viewer' },
  { id: 'vocab', label: 'Vocabulary Drill' },
  { id: 'practice', label: 'Concept Practice' },
]

function App() {
  const [selectedChapterId, setSelectedChapterId] = useState(chapters[0].id)
  const [mode, setMode] = useState(modes[0].id)

  const chapter = useMemo(
    () => chapters.find((item) => item.id === selectedChapterId) || chapters[0],
    [selectedChapterId],
  )

  return (
    <main className="app-shell">
      <header className="app-header">
        <div>
          <h1>F2 Integrated Science Exam Trainer</h1>
        </div>
        <p className="header-copy">
          Compact self-study for notes, vocabulary, and exam practice.
        </p>
      </header>

      <ChapterSelector
        chapters={chapters}
        selectedId={selectedChapterId}
        onSelect={setSelectedChapterId}
      />

      <section className="chapter-summary" aria-label="Selected chapter">
        <div>
          <h2>
            {chapter.id.replace('ch', 'CH ')} · {chapter.title}
            <span className="chapter-title-zh"> {chapter.titleZh}</span>
          </h2>
        </div>
        <span>{chapter.weighting}</span>
      </section>

      <nav className="mode-tabs" aria-label="Study mode">
        {modes.map((item) => (
          <button
            className={mode === item.id ? 'tab active' : 'tab'}
            key={item.id}
            type="button"
            onClick={() => setMode(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      {mode === 'notes' ? <NotesViewer key={`notes-${chapter.id}`} chapter={chapter} /> : null}

      {mode === 'vocab' ? (
        <VocabularyDrill key={`vocab-${chapter.id}`} vocabulary={chapter.vocabulary} />
      ) : null}

      {mode === 'practice' ? (
        <ConceptPractice key={`practice-${chapter.id}`} practice={chapter.practice} />
      ) : null}
    </main>
  )
}

export default App
