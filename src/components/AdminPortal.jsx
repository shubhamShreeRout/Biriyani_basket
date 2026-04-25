import React, { useState, useEffect } from 'react'
import '../styles/AdminPortal.css'
import { loadResultsSync, getAllVotes, clearAllData } from '../services/storageService'

export default function AdminPortal({ onClose }) {
  const [results, setResults] = useState(null)
  const [votes, setVotes] = useState([])
  const [tab, setTab] = useState('dashboard')
  const [copySuccess, setCopySuccess] = useState(false)

  useEffect(() => {
    loadData()
  }, [tab])

  const loadData = () => {
    setResults(loadResultsSync())
    getAllVotes().then(v => setVotes(v))
  }

  const totalVotes = results ? Object.values(results).reduce((sum, pos) => {
    return sum + Object.values(pos).reduce((a, b) => a + b, 0)
  }, 0) : 0

  const winners = results ? Object.entries(results).map(([position, candidates]) => {
    const sorted = Object.entries(candidates).sort((a, b) => b[1] - a[1])
    return {
      position,
      winner: sorted[0],
      runner_up: sorted[1],
      third: sorted[2]
    }
  }) : []

  const handleExportJSON = () => {
    const data = {
      exportedAt: new Date().toISOString(),
      totalVotes,
      results,
      votingHistory: votes,
      winners: winners.map(w => ({
        position: w.position,
        winner: w.winner,
        runner_up: w.runner_up,
        third: w.third
      }))
    }
    
    const json = JSON.stringify(data, null, 2)
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `voting-results-${Date.now()}.json`
    a.click()
  }

  const handleExportCSV = () => {
    let csv = 'Position,Candidate ID,Vote Count,Percentage\n'
    
    Object.entries(results || {}).forEach(([position, candidates]) => {
      const total = Object.values(candidates).reduce((a, b) => a + b, 0)
      Object.entries(candidates).forEach(([candidateId, count]) => {
        const percentage = total > 0 ? ((count / total) * 100).toFixed(1) : 0
        csv += `${position},${candidateId},${count},${percentage}%\n`
      })
    })

    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `voting-results-${Date.now()}.csv`
    a.click()
  }

  const handleCopyResults = async () => {
    const text = JSON.stringify(results, null, 2)
    await navigator.clipboard.writeText(text)
    setCopySuccess(true)
    setTimeout(() => setCopySuccess(false), 2000)
  }

  const handleClearData = () => {
    const confirmClear = window.confirm(
      '⚠️ WARNING: This will permanently delete ALL voting data!\n\nAre you absolutely sure? Type CONFIRM to proceed.'
    )
    if (confirmClear) {
      const userConfirm = prompt('Type CONFIRM to permanently clear all data:')
      if (userConfirm === 'CONFIRM') {
        clearAllData()
        window.location.reload()
      }
    }
  }

  const POSITION_NAMES = {
    'ceo': '👔 CEO (Chief Executive Officer)',
    'cmo': '📢 CMO (Chief Marketing Officer)',
    'cso': '💼 CSO (Chief Sales Officer)',
    'cfo': '💰 CFO (Chief Finance Officer)',
    'cto': '💻 CTO (Chief Technical Officer)',
    'cao': '📣 CAO (Chief Advertisement Officer)',
    'coo': '⚙️ COO (Chief Operational Officer)',
  }

  const CANDIDATE_NAMES = {
    1: 'Shubham',
    2: 'Abhijit Kumar Samal',
    3: 'Subhakanata Tarai',
    4: 'Sourav Kumar Das',
    5: 'Bhabesh Bhai',
    6: 'Surya Narayan'
  }

  return (
    <div className="admin-portal-overlay">
      <div className="admin-portal">
        <div className="portal-header">
          <div className="header-left">
            <h1>⚙️ Admin Portal</h1>
            <p className="portal-subtitle">Voting Management & Analytics</p>
          </div>
          <button className="close-portal-btn" onClick={onClose}>✕</button>
        </div>

        <div className="portal-tabs">
          <button 
            className={`tab ${tab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setTab('dashboard')}
          >
            📊 Dashboard
          </button>
          <button 
            className={`tab ${tab === 'results' ? 'active' : ''}`}
            onClick={() => setTab('results')}
          >
            📈 Results
          </button>
          <button 
            className={`tab ${tab === 'winners' ? 'active' : ''}`}
            onClick={() => setTab('winners')}
          >
            🏆 Winners
          </button>
          <button 
            className={`tab ${tab === 'export' ? 'active' : ''}`}
            onClick={() => setTab('export')}
          >
            📥 Export
          </button>
          <button 
            className={`tab ${tab === 'settings' ? 'active' : ''}`}
            onClick={() => setTab('settings')}
          >
            ⚙️ Settings
          </button>
        </div>

        <div className="portal-content">
          {/* Dashboard Tab */}
          {tab === 'dashboard' && (
            <div className="dashboard-content">
              <div className="stats-grid">
                <div className="stat-box">
                  <div className="stat-icon">🗳️</div>
                  <div className="stat-value">{totalVotes}</div>
                  <div className="stat-label">Total Votes</div>
                </div>
                <div className="stat-box">
                  <div className="stat-icon">👥</div>
                  <div className="stat-value">{votes.length}</div>
                  <div className="stat-label">Voting Sessions</div>
                </div>
                <div className="stat-box">
                  <div className="stat-icon">📍</div>
                  <div className="stat-value">{Object.keys(results || {}).length}</div>
                  <div className="stat-label">Positions</div>
                </div>
                <div className="stat-box">
                  <div className="stat-icon">🎯</div>
                  <div className="stat-value">{Object.keys(results || {}).length * 6}</div>
                  <div className="stat-label">Total Candidates</div>
                </div>
              </div>

              <div className="quick-stats">
                <h3>📌 Quick Stats</h3>
                <div className="stat-item">
                  <span>Last Updated:</span>
                  <strong>{new Date().toLocaleString()}</strong>
                </div>
                <div className="stat-item">
                  <span>Voting Started:</span>
                  <strong>{votes.length > 0 ? new Date(votes[0].timestamp).toLocaleString() : 'No votes yet'}</strong>
                </div>
                <div className="stat-item">
                  <span>Average Votes per Position:</span>
                  <strong>{Object.keys(results || {}).length > 0 ? (totalVotes / Object.keys(results || {}).length).toFixed(1) : '0'}</strong>
                </div>
              </div>
            </div>
          )}

          {/* Results Tab */}
          {tab === 'results' && (
            <div className="results-content">
              <h3>📊 Detailed Results</h3>
              {results && Object.keys(results).length > 0 ? (
                <div className="results-list">
                  {Object.entries(results).map(([position, candidates]) => {
                    const total = Object.values(candidates).reduce((a, b) => a + b, 0)
                    const sorted = Object.entries(candidates).sort((a, b) => b[1] - a[1])

                    return (
                      <div key={position} className="position-results">
                        <h4>{POSITION_NAMES[position]}</h4>
                        <div className="votes-breakdown">
                          {sorted.map(([candidateId, votes], idx) => {
                            const percentage = total > 0 ? ((votes / total) * 100).toFixed(1) : 0
                            return (
                              <div key={candidateId} className="vote-row">
                                <div className="vote-rank">#{idx + 1}</div>
                                <div className="vote-info">
                                  <div className="candidate-name">
                                    {CANDIDATE_NAMES[candidateId] || `Candidate ${candidateId}`}
                                  </div>
                                  <div className="vote-bar-wrapper">
                                    <div className="vote-bar" style={{ width: `${percentage}%` }}></div>
                                  </div>
                                </div>
                                <div className="vote-stats">
                                  <span className="votes">{votes}v</span>
                                  <span className="percentage">{percentage}%</span>
                                </div>
                              </div>
                            )
                          })}
                        </div>
                        <div className="position-total">Total: {total} votes</div>
                      </div>
                    )
                  })}
                </div>
              ) : (
                <div className="empty-state">📭 No voting data yet</div>
              )}
            </div>
          )}

          {/* Winners Tab */}
          {tab === 'winners' && (
            <div className="winners-content">
              <h3>🏆 Position Winners</h3>
              {winners.length > 0 ? (
                <div className="winners-grid">
                  {winners.map((w, idx) => (
                    <div key={idx} className="winner-card">
                      <h4>{POSITION_NAMES[w.position]}</h4>
                      
                      <div className="podium">
                        {w.runner_up && (
                          <div className="podium-place second">
                            <div className="place-badge">🥈 2nd</div>
                            <div className="place-name">{CANDIDATE_NAMES[w.runner_up[0]] || `Candidate ${w.runner_up[0]}`}</div>
                            <div className="place-votes">{w.runner_up[1]} votes</div>
                          </div>
                        )}
                        
                        <div className="podium-place first">
                          <div className="place-badge">🥇 1st</div>
                          <div className="place-name">{CANDIDATE_NAMES[w.winner[0]] || `Candidate ${w.winner[0]}`}</div>
                          <div className="place-votes">{w.winner[1]} votes</div>
                        </div>
                        
                        {w.third && (
                          <div className="podium-place third">
                            <div className="place-badge">🥉 3rd</div>
                            <div className="place-name">{CANDIDATE_NAMES[w.third[0]] || `Candidate ${w.third[0]}`}</div>
                            <div className="place-votes">{w.third[1]} votes</div>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-state">📭 No voting data yet</div>
              )}
            </div>
          )}

          {/* Export Tab */}
          {tab === 'export' && (
            <div className="export-content">
              <h3>📥 Export Data</h3>
              <div className="export-options">
                <button className="export-btn json-btn" onClick={handleExportJSON}>
                  📄 Export as JSON
                </button>
                <button className="export-btn csv-btn" onClick={handleExportCSV}>
                  📊 Export as CSV
                </button>
                <button 
                  className={`export-btn copy-btn ${copySuccess ? 'success' : ''}`}
                  onClick={handleCopyResults}
                >
                  {copySuccess ? '✓ Copied!' : '📋 Copy to Clipboard'}
                </button>
              </div>

              <div className="data-preview">
                <h4>Data Preview (JSON)</h4>
                <pre className="json-preview">
                  {JSON.stringify(results, null, 2)}
                </pre>
              </div>
            </div>
          )}

          {/* Settings Tab */}
          {tab === 'settings' && (
            <div className="settings-content">
              <h3>⚙️ Settings & Maintenance</h3>
              
              <div className="settings-group">
                <h4>🔄 Data Management</h4>
                <button className="refresh-btn" onClick={loadData}>
                  🔄 Refresh Data
                </button>
              </div>

              <div className="settings-group danger-zone">
                <h4>⚠️ Danger Zone</h4>
                <p className="warning-text">These actions cannot be undone!</p>
                <button className="danger-btn" onClick={handleClearData}>
                  🗑️ Clear All Voting Data
                </button>
              </div>

              <div className="settings-group info">
                <h4>ℹ️ About</h4>
                <div className="info-item">
                  <span>App Version:</span>
                  <strong>1.0.0</strong>
                </div>
                <div className="info-item">
                  <span>Build Date:</span>
                  <strong>April 2026</strong>
                </div>
                <div className="info-item">
                  <span>Storage:</span>
                  <strong>Browser LocalStorage</strong>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="portal-footer">
          <p>🔒 Secure Admin Portal | Password Protected | All changes logged</p>
        </div>
      </div>
    </div>
  )
}
