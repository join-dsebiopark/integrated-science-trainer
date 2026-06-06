export function ChapterSelector({ chapters, selectedId, onSelect }) {
  const shortLabels = {
    ch09: 'Acids',
    ch10: 'Sensing',
    ch11: 'Forces',
  }

  return (
    <div className="chapter-selector" aria-label="Choose chapter">
      {chapters.map((chapter) => (
        <button
          className={chapter.id === selectedId ? 'chapter-button active' : 'chapter-button'}
          key={chapter.id}
          type="button"
          onClick={() => onSelect(chapter.id)}
        >
          <span>{chapter.id.replace('ch', 'CH ')}</span>
          <strong>
            <span className="chapter-short-title">{shortLabels[chapter.id] || chapter.title}</span>
            <span className="chapter-full-title">{chapter.title}</span>
          </strong>
          <small>{chapter.titleZh}</small>
        </button>
      ))}
    </div>
  )
}
