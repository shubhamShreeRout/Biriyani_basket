// Local storage service for votes (no backend required)
const STORAGE_KEY = 'biryani_basket_votes'
const RESULTS_KEY = 'biryani_basket_results'

export async function saveVote(votes) {
  try {
    const results = loadResultsSync() || {}

    // Process each vote
    Object.entries(votes).forEach(([position, candidateId]) => {
      if (!results[position]) {
        results[position] = {}
      }
      if (!results[position][candidateId]) {
        results[position][candidateId] = 0
      }
      results[position][candidateId]++
    })

    localStorage.setItem(RESULTS_KEY, JSON.stringify(results))

    // Store individual vote for tracking
    const allVotes = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    allVotes.push({
      votes,
      timestamp: new Date().toISOString()
    })
    localStorage.setItem(STORAGE_KEY, JSON.stringify(allVotes))

    return { success: true }
  } catch (error) {
    console.error('Error saving vote:', error)
    return { success: false, error: error.message }
  }
}

export async function loadResults() {
  try {
    const results = localStorage.getItem(RESULTS_KEY)
    return results ? JSON.parse(results) : {}
  } catch (error) {
    console.error('Error loading results:', error)
    return {}
  }
}

export function loadResultsSync() {
  try {
    const results = localStorage.getItem(RESULTS_KEY)
    return results ? JSON.parse(results) : {}
  } catch (error) {
    console.error('Error loading results:', error)
    return {}
  }
}

export async function getAllVotes() {
  try {
    const votes = localStorage.getItem(STORAGE_KEY)
    return votes ? JSON.parse(votes) : []
  } catch (error) {
    console.error('Error loading votes:', error)
    return []
  }
}

export function clearAllData() {
  localStorage.removeItem(STORAGE_KEY)
  localStorage.removeItem(RESULTS_KEY)
}
