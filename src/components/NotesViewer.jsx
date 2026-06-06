import { useMemo, useState } from 'react'
import { MemorySheet } from './MemorySheet'
import { VocabularyTable } from './VocabularyTable'

function getItemTopic(item) {
  return item.topic || 'Chapter overview'
}

function getItemText(item) {
  if (typeof item === 'string') return item
  if (item.text) return item.text
  return `${item.english} / ${item.chinese}`
}

function getTopics(chapter) {
  const topics = chapter.vocabulary.map(getItemTopic)
  return [...new Set(topics)]
}

function groupContent(chapter, topics, key) {
  if (chapter[key].some((item) => typeof item !== 'string' && item.topic)) {
    return chapter[key].reduce((groups, item) => {
      const topic = getItemTopic(item)
      groups[topic] = [...(groups[topic] || []), item]
      return groups
    }, {})
  }

  return { [topics[0]]: chapter[key] }
}

export function NotesViewer({ chapter }) {
  const topics = useMemo(() => getTopics(chapter), [chapter])
  const [selectedTopic, setSelectedTopic] = useState(topics[0])

  const activeTopic = topics.includes(selectedTopic) ? selectedTopic : topics[0]
  const vocabulary = chapter.vocabulary.filter((item) => getItemTopic(item) === activeTopic)
  const notesByTopic = groupContent(chapter, topics, 'notes')
  const memoryByTopic = groupContent(chapter, topics, 'memorySheet')
  const notes = notesByTopic[activeTopic] || []
  const memorySheet = memoryByTopic[activeTopic] || []

  return (
    <section className="panel" aria-labelledby="notes-heading">
      <div className="section-heading">
        <p className="eyebrow">Notes Viewer</p>
        <h2 id="notes-heading">Revise the key ideas</h2>
      </div>

      <div className="topic-tabs" aria-label="Choose notes topic">
        {topics.map((topic) => (
          <button
            className={topic === activeTopic ? 'topic-tab active' : 'topic-tab'}
            key={topic}
            type="button"
            onClick={() => setSelectedTopic(topic)}
          >
            {topic}
          </button>
        ))}
      </div>

      <div className="stack">
        <section className="study-block" aria-labelledby="vocab-heading">
          <h3 id="vocab-heading">Vocabulary: {activeTopic}</h3>
          <VocabularyTable vocabulary={vocabulary} />
        </section>

        <section className="study-block" aria-labelledby="notes-list-heading">
          <h3 id="notes-list-heading">Notes</h3>
          <ul className="note-list">
            {notes.map((note) => (
              <li key={getItemText(note)}>{getItemText(note)}</li>
            ))}
          </ul>
        </section>

        <section className="study-block" aria-labelledby="memory-heading">
          <h3 id="memory-heading">Memory Sheet</h3>
          <MemorySheet items={memorySheet} />
        </section>
      </div>
    </section>
  )
}
