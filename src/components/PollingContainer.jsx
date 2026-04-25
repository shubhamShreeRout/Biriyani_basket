import React, { useState, useEffect } from 'react'
import '../styles/PollingContainer.css'
import PositionSelector from './PositionSelector'
import CandidateSelector from './CandidateSelector'
import { saveVote } from '../services/storageService'

const POSITIONS = [
  { id: 'ceo', label: 'Chief Executive Officer (CEO)', emoji: '👔' },
  { id: 'cmo', label: 'Chief Marketing Officer (CMO)', emoji: '📢' },
  { id: 'cso', label: 'Chief Sales Officer (CSO)', emoji: '💼' },
  { id: 'cfo', label: 'Chief Finance Officer (CFO)', emoji: '💰' },
  { id: 'cto', label: 'Chief Technical Officer (CTO)', emoji: '💻' },
  { id: 'cao', label: 'Chief Advertisement Officer (CAO)', emoji: '📣' },
  { id: 'coo', label: 'Chief Operational Officer (COO)', emoji: '⚙️' },
]

const CANDIDATES = [
  { id: 1, name: 'Shubham', initial: 'S' },
  { id: 2, name: 'Abhijit Kumar Samal', initial: 'A' },
  { id: 3, name: 'Subhakanata Tarai', initial: 'S' },
  { id: 4, name: 'Sourav Kumar Das', initial: 'S' },
  { id: 5, name: 'Bhabesh Bhai', initial: 'B' },
  { id: 6, name: 'Surya Narayan', initial: 'S' },
]

export default function PollingContainer({ onVoteComplete }) {
  const [currentPositionIndex, setCurrentPositionIndex] = useState(0)
  const [votes, setVotes] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [slideDirection, setSlideDirection] = useState('forward')

  const currentPosition = POSITIONS[currentPositionIndex]

  const handleCandidateSelect = (candidateId) => {
    setVotes(prev => ({
      ...prev,
      [currentPosition.id]: candidateId
    }))
  }

  const handleNext = () => {
    if (currentPositionIndex < POSITIONS.length - 1) {
      setSlideDirection('forward')
      setCurrentPositionIndex(currentPositionIndex + 1)
    }
  }

  const handlePrevious = () => {
    if (currentPositionIndex > 0) {
      setSlideDirection('backward')
      setCurrentPositionIndex(currentPositionIndex - 1)
    }
  }

  const handleSubmit = async () => {
    if (Object.keys(votes).length === POSITIONS.length) {
      setSubmitted(true)
      await saveVote(votes)
      setTimeout(() => {
        onVoteComplete()
      }, 1000)
    } else {
      alert('Please vote for all positions!')
    }
  }

  const selectedCandidate = votes[currentPosition.id]
  const completionPercentage = (Object.keys(votes).length / POSITIONS.length) * 100

  return (
    <div className="polling-container">
      <div className="progress-bar">
        <div 
          className="progress-fill" 
          style={{ width: `${completionPercentage}%` }}
        ></div>
      </div>

      <div className="position-header">
        <span className="position-emoji">{currentPosition.emoji}</span>
        <div className="position-info">
          <h2>{currentPosition.label}</h2>
          <span className="position-counter">{currentPositionIndex + 1}/{POSITIONS.length}</span>
        </div>
      </div>

      <div className={`candidate-container ${slideDirection}`}>
        <CandidateSelector
          candidates={CANDIDATES}
          selectedId={selectedCandidate}
          onSelect={handleCandidateSelect}
        />
      </div>

      <div className="controls">
        <button
          className="btn btn-secondary"
          onClick={handlePrevious}
          disabled={currentPositionIndex === 0}
        >
          ← Previous
        </button>

        <div className="votes-indicator">
          {Object.keys(votes).length}/{POSITIONS.length}
        </div>

        {currentPositionIndex === POSITIONS.length - 1 ? (
          <button
            className={`btn btn-primary submit-btn ${submitted ? 'submitted' : ''}`}
            onClick={handleSubmit}
            disabled={submitted}
          >
            {submitted ? '✓ Submitted' : '✓ Submit Vote'}
          </button>
        ) : (
          <button
            className="btn btn-primary"
            onClick={handleNext}
            disabled={!selectedCandidate}
          >
            Next →
          </button>
        )}
      </div>
    </div>
  )
}
