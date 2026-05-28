import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { registerUser, loginUser } from '../lib/auth'

function AuthModal({ onSuccess }) {
  const [mode, setMode] = useState('login')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit() {
    if (!username || !password) {
      setError('Please fill in all fields!')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters!')
      return
    }

    setLoading(true)
    setError('')

    try {
      if (mode === 'register') {
        await registerUser(username, password)
      } else {
        await loginUser(username, password)
      }
      onSuccess()
    } catch (err) {
      if (err.message.includes('already registered')) {
        setError('Username already taken!')
      } else if (err.message.includes('Invalid login')) {
        setError('Wrong username or password!')
      } else {
        setError(err.message)
      }
    }

    setLoading(false)
  }

  const inputStyle = {
    width: '100%',
    padding: '10px 14px',
    borderRadius: '8px',
    border: '1px solid #ddd',
    fontSize: '1rem',
    fontFamily: 'Georgia, serif',
    boxSizing: 'border-box',
    outline: 'none'
  }

  const buttonStyle = {
    width: '100%',
    padding: '12px',
    borderRadius: '8px',
    border: 'none',
    background: '#4a90d9',
    color: 'white',
    fontSize: '1rem',
    fontFamily: 'Georgia, serif',
    cursor: 'pointer',
    marginTop: '8px'
  }

  return (
    <div style={{
      position: 'fixed', inset: 0,
      background: 'rgba(0,0,0,0.6)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 9999
    }}>
      <motion.div
        initial={{ scale: 0.8, opacity: 0, y: 40 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: 'spring', damping: 20, stiffness: 300 }}
        style={{
          background: '#fffdf5',
          borderRadius: '16px',
          padding: '36px',
          width: '90%',
          maxWidth: '420px',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          fontFamily: 'Georgia, serif'
        }}
      >
        <h2 style={{ margin: '0 0 8px', fontSize: '1.6rem', color: '#333' }}>
          {mode === 'login' ? '🗺️ Welcome back!' : '📌 Join Atlas'}
        </h2>
        <p style={{ margin: '0 0 24px', color: '#888', fontSize: '0.9rem' }}>
          {mode === 'login'
            ? 'Log in to see and manage your pins'
            : 'Pick an anonymous name and start pinning!'}
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <input
            placeholder="Username"
            value={username}
            onChange={e => setUsername(e.target.value)}
            style={inputStyle}
          />
          <input
            placeholder="Password"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSubmit()}
            style={inputStyle}
          />
        </div>

        <AnimatePresence>
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              style={{ color: '#e05', margin: '12px 0 0', fontSize: '0.9rem' }}
            >
              {error}
            </motion.p>
          )}
        </AnimatePresence>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleSubmit}
          disabled={loading}
          style={buttonStyle}
        >
          {loading ? 'Please wait...' : mode === 'login' ? 'Log In' : 'Create Account'}
        </motion.button>

        <p style={{ textAlign: 'center', marginTop: '16px', fontSize: '0.9rem', color: '#888' }}>
          {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
          <span
            onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError('') }}
            style={{ color: '#4a90d9', cursor: 'pointer', textDecoration: 'underline' }}
          >
            {mode === 'login' ? 'Register' : 'Log In'}
          </span>
        </p>
      </motion.div>
    </div>
  )
}

export default AuthModal