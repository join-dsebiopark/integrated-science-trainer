export function normalizeAnswer(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
}

export function editDistance(a, b) {
  const left = normalizeAnswer(a)
  const right = normalizeAnswer(b)
  const rows = left.length + 1
  const cols = right.length + 1
  const dp = Array.from({ length: rows }, () => Array(cols).fill(0))

  for (let row = 0; row < rows; row += 1) dp[row][0] = row
  for (let col = 0; col < cols; col += 1) dp[0][col] = col

  for (let row = 1; row < rows; row += 1) {
    for (let col = 1; col < cols; col += 1) {
      const cost = left[row - 1] === right[col - 1] ? 0 : 1
      dp[row][col] = Math.min(
        dp[row - 1][col] + 1,
        dp[row][col - 1] + 1,
        dp[row - 1][col - 1] + cost,
      )
    }
  }

  return dp[left.length][right.length]
}

export function checkSpellingAnswer(input, answer) {
  const normalizedInput = normalizeAnswer(input)
  const normalizedAnswer = normalizeAnswer(answer)

  if (!normalizedInput) {
    return {
      status: 'wrong',
      message: `Wrong. Correct answer: ${answer}`,
    }
  }

  if (normalizedInput === normalizedAnswer) {
    return {
      status: 'correct',
      message: 'Correct',
    }
  }

  const distance = editDistance(normalizedInput, normalizedAnswer)
  const almostThreshold = normalizedAnswer.length <= 5 ? 1 : 2

  if (distance <= almostThreshold) {
    return {
      status: 'almost',
      message: `Almost correct. Check spelling: ${answer}`,
    }
  }

  return {
    status: 'wrong',
    message: `Wrong. Correct answer: ${answer}`,
  }
}
