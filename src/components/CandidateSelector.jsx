import React from 'react'
import '../styles/CandidateSelector.css'

export default function CandidateSelector({ candidates, selectedId, onSelect }) {
  return (
    <div className="candidate-selector">
      {candidates.map(candidate => (
        <button
          key={candidate.id}
          className={`candidate-card ${selectedId === candidate.id ? 'selected' : ''}`}
          onClick={() => onSelect(candidate.id)}
        >
          <div className="candidate-avatar">{candidate.initial}</div>
          <div className="candidate-name">{candidate.name}</div>
          {selectedId === candidate.id && <div className="check-mark">✓</div>}
        </button>
      ))}
    </div>
  )
}
