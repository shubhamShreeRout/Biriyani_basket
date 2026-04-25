import React, { useState, useEffect } from 'react'
import '../styles/ResultsContainer.css'
import ResultChart from './ResultChart'

export default function ResultsContainer({ results, onBack }) {
  const [resultsData, setResultsData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (results) {
      setResultsData(results)
      setLoading(false)
    }
  }, [results])

  if (loading) {
    return <div className="results-loading">Loading results...</div>
  }

  return (
    <div className="results-container">
      <h2>📊 Live Results</h2>
      
      {resultsData && Object.keys(resultsData).length > 0 ? (
        <div className="results-grid">
          {Object.entries(resultsData).map(([position, data]) => (
            <ResultChart key={position} position={position} data={data} />
          ))}
        </div>
      ) : (
        <div className="no-results">
          <p>No votes yet. Be the first to vote!</p>
        </div>
      )}

      <button className="btn btn-primary back-btn" onClick={onBack}>
        ← Back to Voting
      </button>
    </div>
  )
}
