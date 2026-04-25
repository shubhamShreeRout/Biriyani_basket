import React from 'react'
import '../styles/ResultChart.css'

const CANDIDATES = [
  { id: 1, name: 'Shubham' },
  { id: 2, name: 'Abhijit Kumar Samal' },
  { id: 3, name: 'Subhakanata Tarai' },
  { id: 4, name: 'Sourav Kumar Das' },
  { id: 5, name: 'Bhabesh Bhai' },
  { id: 6, name: 'Surya Narayan' },
]

const POSITIONS = {
  'ceo': 'CEO',
  'cmo': 'CMO',
  'cso': 'CSO',
  'cfo': 'CFO',
  'cto': 'CTO',
  'cao': 'CAO',
  'coo': 'COO',
}

export default function ResultChart({ position, data }) {
  const candidateMap = Object.fromEntries(CANDIDATES.map(c => [c.id, c.name]))
  const total = Object.values(data).reduce((sum, count) => sum + count, 0)

  const sortedVotes = Object.entries(data)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)

  return (
    <div className="result-chart">
      <h3>{POSITIONS[position] || position.toUpperCase()}</h3>
      <div className="votes-list">
        {sortedVotes.map(([candidateId, votes], index) => {
          const percentage = total > 0 ? (votes / total * 100).toFixed(1) : 0
          const candidateName = candidateMap[candidateId] || `Candidate ${candidateId}`
          
          return (
            <div key={candidateId} className="vote-item">
              <div className="vote-rank">#{index + 1}</div>
              <div className="vote-info">
                <div className="vote-name">{candidateName}</div>
                <div className="vote-bar-container">
                  <div className="vote-bar" style={{ width: `${percentage}%` }}></div>
                </div>
              </div>
              <div className="vote-count">{votes}</div>
            </div>
          )
        })}
      </div>
      <div className="total-votes">Total Votes: {total}</div>
    </div>
  )
}
