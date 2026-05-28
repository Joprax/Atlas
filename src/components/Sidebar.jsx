import { motion, AnimatePresence } from 'motion/react'
import { useState } from 'react'
import { supabase } from '../lib/supabase'

function Sidebar({ pins, currentUser, onPinDeleted, onPinClick }) {
  const [open, setOpen] = useState(false)
  const [deletingId, setDeletingId] = useState(null)

  const userPins = pins.filter(p => p.user_id === currentUser?.id)

  function canDelete(pin) {
    const created = new Date(pin.created_at)
    const now = new Date()
    const diffHours = (now - created) / (1000 * 60 * 60)
    return diffHours >= 2
  }

  function timeUntilDelete(pin) {
    const created = new Date(pin.created_at)
    const now = new Date()
    const diffMinutes = 120 - Math.floor((now - created) / (1000 * 60))
    if (diffMinutes <= 0) return null
    const h = Math.floor(diffMinutes / 60)
    const m = diffMinutes % 60
    if (h > 0) return `${h}h ${m}m left`
    return `${m}m left`
  }

  async function handleDelete(pin) {
    if (!canDelete(pin)) return
    setDeletingId(pin.id)
    await supabase.from('pins').delete().eq('id', pin.id)
    onPinDeleted()
    setDeletingId(null)
  }

  return (
    <>
      {/* Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(!open)}
        style={{
          position: 'fixed', top: '16px', left: '16px',
          zIndex: 1000, background: '#fffdf5',
          border: '1px solid #ddd', borderRadius: '12px',
          padding: '10px 16px', cursor: 'pointer',
          fontFamily: 'Georgia, serif', fontSize: '0.95rem',
          boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
        }}
      >
        📌 My Pins {userPins.length > 0 && `(${userPins.length})`}
      </motion.button>

      {/* Sidebar Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: -320, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -320, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 250 }}
            style={{
              position: 'fixed', top: 0, left: 0,
              width: '300px', height: '100vh',
              background: '#fffdf5', zIndex: 999,
              boxShadow: '4px 0 24px rgba(0,0,0,0.15)',
              display: 'flex', flexDirection: 'column',
              fontFamily: 'Georgia, serif'
            }}
          >
            {/* Header */}
            <div style={{
              padding: '24px 20px 16px',
              borderBottom: '1px solid #eee'
            }}>
              <h2 style={{ margin: 0, fontSize: '1.3rem', color: '#333' }}>
                📌 My Pins
              </h2>
              <p style={{ margin: '4px 0 0', color: '#888', fontSize: '0.85rem' }}>
                Hi, <strong>{currentUser?.username}</strong>!
              </p>
            </div>

            {/* Pin List */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '12px' }}>
              {userPins.length === 0 ? (
                <p style={{ color: '#aaa', textAlign: 'center', marginTop: '40px', fontSize: '0.9rem' }}>
                  You haven't pinned anything yet!<br />Click anywhere on the map to start.
                </p>
              ) : (
                userPins.map(pin => (
                  <motion.div
                    key={pin.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{
                      background: 'white',
                      borderRadius: '10px',
                      padding: '12px',
                      marginBottom: '10px',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                      cursor: 'pointer'
                    }}
                    onClick={() => { onPinClick(pin); setOpen(false) }}
                  >
                    <p style={{ margin: '0 0 4px', fontWeight: 'bold', color: '#333' }}>
                      {pin.title}
                    </p>
                    <p style={{
                      margin: '0 0 8px', color: '#888',
                      fontSize: '0.82rem',
                      whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'
                    }}>
                      {pin.message}
                    </p>

                    {canDelete(pin) ? (
                      <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={e => { e.stopPropagation(); handleDelete(pin) }}
                        disabled={deletingId === pin.id}
                        style={{
                          padding: '5px 10px', borderRadius: '6px',
                          border: 'none', background: '#ff4d4d',
                          color: 'white', fontSize: '0.8rem',
                          cursor: 'pointer'
                        }}
                      >
                        {deletingId === pin.id ? 'Deleting...' : '🗑️ Delete'}
                      </motion.button>
                    ) : (
                      <p style={{ margin: 0, fontSize: '0.78rem', color: '#bbb' }}>
                        🔒 {timeUntilDelete(pin)}
                      </p>
                    )}
                  </motion.div>
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Sidebar