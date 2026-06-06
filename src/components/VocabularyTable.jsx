export function VocabularyTable({ vocabulary }) {
  const visibleVocabulary = vocabulary.filter((item) => item.level !== 'passive')

  return (
    <>
      <div className="vocab-card-list">
        {visibleVocabulary.map((item) => (
          <article className="vocab-card" key={item.id || item.term || item.english}>
            <strong>{item.english || item.term}</strong>
            <dl>
              <div>
                <dt>中文</dt>
                <dd>{item.chinese || item.zh}</dd>
              </div>
              <div>
                <dt>Spelling help</dt>
                <dd>{item.spellingHelp || '-'}</dd>
              </div>
              <div>
                <dt>Level</dt>
                <dd>{item.level ? item.level[0].toUpperCase() + item.level.slice(1) : '-'}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
      <div className="table-wrap">
        <table className="vocab-table">
          <thead>
            <tr>
              <th>English</th>
              <th>中文</th>
              <th>Spelling help</th>
              <th>Level</th>
            </tr>
          </thead>
          <tbody>
            {visibleVocabulary.map((item) => (
              <tr key={item.id || item.term || item.english}>
                <td>{item.english || item.term}</td>
                <td>{item.chinese || item.zh}</td>
                <td>{item.spellingHelp || '-'}</td>
                <td>{item.level ? item.level[0].toUpperCase() + item.level.slice(1) : '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
