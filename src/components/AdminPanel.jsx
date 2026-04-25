import React, { useState, useEffect } from 'react'
import '../styles/AdminPanel.css'
import { loadResultsSync, getAllVotes, clearAllData } from '../services/storageService'

export default function AdminPanel({ onClose }) {
  const [results, setResults] = useState(null)
  const [votes, setVotes] = useState([])
  const [showStats, setShowStats] = useState(true)

  useEffect(() => {
    setResults(loadResultsSync())
    getAllVotes().then(v => setVotes(v))
  }, [])

  const handleClearData = () => {
    if (window.confirm('Are you sure you want to clear all votes? This cannot be undone!')) {
      clearAllData()
      window.location.reload()
    }
  }

  const handleExport = () => {
    const data = {
      results,
      votes,
      exportedAt: new Date().toISOString()
    }
    const json = JSON.stringify(data, null, 2)
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `voting-results-${Date.now()}.json`
    a.click()
  }

  const totalVotes = Object.values(results || {}).reduce((sum, pos) => {
    return sum + Object.values(pos).reduce((a, b) => a + b, 0)
  }, 0)

  return (
    <div className="admin-panel">
      <div className="admin-header">
        <h2>📊 Admin Panel</h2>
        <button className="close-btn" onClick={onClose}>✕</button>
      </div>

      <div className="admin-stats">
        <div className="stat-card">
          <div className="stat-number">{totalVotes}</div>
          <div className="stat-label">Total Votes</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{votes.length}</div>
          <div className="stat-label">Total Sessions</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{Object.keys(results || {}).length}</div>
          <div className="stat-label">Positions</div>
        </div>
      </div>

      <div className="admin-actions">
        <button className="btn btn-export" onClick={handleExport}>
          📥 Export Results as JSON
        </button>
        <button className="btn btn-danger" onClick={handleClearData}>
          🗑️ Clear All Data
        </button>
      </div>

      {results && (
        <div className="admin-results">
          <h3>Vote Breakdown by Position</h3>
          <div className="results-table">
            {Object.entries(results).map(([position, candidates]) => (
              <div key={position} className="position-row">
                <div className="position-name">{position.toUpperCase()}</div>
                <div className="candidates-votes">
                  {Object.entries(candidates)
                    .sort((a, b) => b[1] - a[1])
                    .map(([candidateId, votes]) => (
                      <span key={candidateId} className="vote-badge">
                        #{candidateId}: {votes}v
                      </span>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="admin-footer">
        <small>Admin Panel - Use browser console to execute admin functions</small>
      </div>
    </div>
  )
}
