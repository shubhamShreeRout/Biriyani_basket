import React, { useState } from 'react'
import '../styles/AdminAuth.css'

const ADMIN_PIN = '996969'

export default function AdminAuth({ onAuthenticated }) {
  const [pin, setPin] = useState('')
  const [error, setError] = useState('')
  const [attempts, setAttempts] = useState(0)
  const [locked, setLocked] = useState(false)

  const handlePinInput = (digit) => {
    if (locked) return
    
    if (pin.length < 6) {
      setPin(pin + digit)
      setError('')
    }
  }

  const handleClear = () => {
    if (locked) return
    setPin('')
    setError('')
  }

  const handleBackspace = () => {
    if (locked) return
    setPin(pin.slice(0, -1))
    setError('')
  }

  const handleSubmit = () => {
    if (locked) return
    
    if (pin === ADMIN_PIN) {
      setPin('')
      setError('')
      setAttempts(0)
      onAuthenticated(true)
    } else {
      const newAttempts = attempts + 1
      setAttempts(newAttempts)
      setError(`❌ Invalid PIN (${3 - newAttempts} attempts left)`)
      setPin('')

      if (newAttempts >= 3) {
        setLocked(true)
        setError('🔒 Admin access locked for 60 seconds')
        setTimeout(() => {
          setLocked(false)
          setAttempts(0)
          setError('')
        }, 60000)
      }
    }
  }

  return (
    <div className="admin-auth-overlay">
      <div className="auth-container">
        <div className="auth-header">
          <div className="lock-icon">🔒</div>
          <h2>Admin Portal</h2>
          <p>Enter PIN to access</p>
        </div>

        <div className="pin-display">
          <div className="pin-dots">
            {[...Array(6)].map((_, i) => (
              <div 
                key={i} 
                className={`pin-dot ${i < pin.length ? 'filled' : ''}`}
              >
                {i < pin.length ? '●' : '○'}
              </div>
            ))}
          </div>
        </div>

        {error && (
          <div className={`error-message ${locked ? 'locked' : ''}`}>
            {error}
          </div>
        )}

        <div className="pin-keypad">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(digit => (
            <button
              key={digit}
              className="pin-key"
              onClick={() => handlePinInput(digit.toString())}
              disabled={locked}
            >
              {digit}
            </button>
          ))}
          <button
            className="pin-key clear-key"
            onClick={handleClear}
            disabled={locked}
          >
            CLEAR
          </button>
          <button
            className="pin-key"
            onClick={() => handlePinInput('0')}
            disabled={locked}
          >
            0
          </button>
          <button
            className="pin-key backspace-key"
            onClick={handleBackspace}
            disabled={locked}
          >
            ← DEL
          </button>
        </div>

        <button
          className="submit-btn"
          onClick={handleSubmit}
          disabled={pin.length !== 6 || locked}
        >
          {locked ? '🔒 LOCKED' : 'SUBMIT'}
        </button>

        <p className="security-note">🛡️ Secure admin access only</p>
      </div>
    </div>
  )
}
