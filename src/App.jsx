import React, { useState, useEffect } from 'react'
import './App.css'
import PollingContainer from './components/PollingContainer'
import ResultsContainer from './components/ResultsContainer'
import AdminAuth from './components/AdminAuth'
import AdminPortal from './components/AdminPortal'
import { loadResults, saveVote } from './services/storageService'

export default function App() {
  const [currentView, setCurrentView] = useState('home')
  const [results, setResults] = useState(null)
  const [hasVoted, setHasVoted] = useState(false)
  const [showAdminAccess, setShowAdminAccess] = useState(false)
  const [adminAuthenticated, setAdminAuthenticated] = useState(false)

  useEffect(() => {
    loadResults().then(data => setResults(data))
  }, [])

  const handleVoteComplete = () => {
    setHasVoted(true)
    loadResults().then(data => setResults(data))
    setTimeout(() => {
      setCurrentView('results')
    }, 1500)
  }

  const handleAdminClick = () => {
    setShowAdminAccess(true)
  }

  const handleAdminAuth = (authenticated) => {
    if (authenticated) {
      setAdminAuthenticated(true)
      setShowAdminAccess(false)
    }
  }

  const handleCloseAdminPortal = () => {
    setAdminAuthenticated(false)
    setShowAdminAccess(false)
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🍛 Biryani Basket Leadership Voting</h1>
        <p>Choose your leadership team</p>
        <button className="admin-btn" onClick={handleAdminClick} title="Admin Portal">⚙️</button>
      </header>

      <main className="app-main">
        {currentView === 'home' && !hasVoted && (
          <PollingContainer onVoteComplete={handleVoteComplete} />
        )}
        
        {currentView === 'results' || hasVoted && currentView !== 'home' ? (
          <ResultsContainer results={results} onBack={() => {
            setCurrentView('home')
            setHasVoted(false)
          }} />
        ) : null}

        {currentView === 'home' && !hasVoted && results && (
          <button 
            className="view-results-btn" 
            onClick={() => setCurrentView('results')}
          >
            📊 View Results
          </button>
        )}
      </main>

      {showAdminAccess && !adminAuthenticated && (
        <AdminAuth onAuthenticated={handleAdminAuth} />
      )}

      {adminAuthenticated && (
        <AdminPortal onClose={handleCloseAdminPortal} />
      )}
    </div>
  )
}
