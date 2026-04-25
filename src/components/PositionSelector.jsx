import React from 'react'
import '../styles/PositionSelector.css'

export default function PositionSelector({ positions, selectedId, onSelect }) {
  return (
    <div className="position-selector">
      {positions.map(position => (
        <button
          key={position.id}
          className={`position-card ${selectedId === position.id ? 'active' : ''}`}
          onClick={() => onSelect(position.id)}
        >
          <span className="position-emoji">{position.emoji}</span>
          <span className="position-short">{position.label.split('(')[1]?.split(')')[0] || 'CEO'}</span>
        </button>
      ))}
    </div>
  )
}
