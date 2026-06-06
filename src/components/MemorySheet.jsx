function getItemText(item) {
  if (typeof item === 'string') return item
  if (item.text) return item.text
  return `${item.english} / ${item.chinese}`
}

export function MemorySheet({ items }) {
  return (
    <ol className="memory-list">
      {items.map((item) => (
        <li key={getItemText(item)}>{getItemText(item)}</li>
      ))}
    </ol>
  )
}
