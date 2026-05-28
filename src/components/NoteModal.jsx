import { motion, AnimatePresence } from 'motion/react'
import { useState } from 'react'
import { supabase } from '../lib/supabase'
import { Filter } from 'bad-words'

const filter = new Filter()

// Add custom Cebuano/Filipino bad words here
filter.addWords('puta', 'putang', 'gago', 'tangina', 'leche', 'yawa', 'bobo', 'tanga', 'ulol', 'bogo', 'buang', 'atay')

function NoteModal({ location, pin, currentUser, onClose, onSaved }) {
  const [title, setTitle] = useState(pin?.title || '')
  const [message, setMessage] = useState(pin?.message || '')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const isViewing = !!pin

  async function handleSave() {
    if (!title || !message) {
      setError('Please fill in both title and message!')
      return
    }

    try {
      filter.clean(title)
      filter.clean(message)
    } catch {
      setError('Your message contains inappropriate content. Please keep it respectful!')
      return
    }

    if (filter.isProfane(title) || filter.isProfane(message)) {
      setError('Your message contains inappropriate content. Please keep it respectful!')
      return
    }

    setSaving(true)
    setError('')

    await supabase.from('pins').insert({
      lat: location.lat,
      lng: location.lng,
      title,
      message,
      user_id: currentUser.id,
      username: currentUser.username
    })

    setSaving(false)
    onSaved()
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        style={{
          position: 'fixed', inset: 0,
          background: 'rgba(0,0,0,0.5)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 9999
        }}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0, y: 40 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.8, opacity: 0, y: 40 }}
          transition={{ type: 'spring', damping: 20, stiffness: 300 }}
          onClick={e => e.stopPropagation()}
          style={{
            background: '#fffdf5',
            borderRadius: '16px',
            padding: '32px',
            width: '90%',
            maxWidth: '480px',
            boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
            fontFamily: 'Georgia, serif'
          }}
        >
          <h2 style={{ margin: '0 0 4px', fontSize: '1.4rem', color: '#333' }}>
            {isViewing ? '📌 ' + pin.title : '📝 Leave a Note'}
          </h2>

          {isViewing && (
            <p style={{ margin: '0 0 16px', fontSize: '0.85rem', color: '#aaa' }}>
              left by <strong>{pin.username || 'Anonymous'}</strong>
            </p>
          )}

          {!isViewing && (
            <input
              placeholder="Title"
              value={title}
              onChange={e => setTitle(e.target.value)}
              style={{
                width: '100%', padding: '10px',
                marginBottom: '12px', borderRadius: '8px',
                border: '1px solid #ddd', fontSize: '1rem',
                fontFamily: 'Georgia, serif', boxSizing: 'border-box'
              }}
            />
          )}

          <textarea
            placeholder="Write your message..."
            value={message}
            onChange={e => setMessage(e.target.value)}
            readOnly={isViewing}
            rows={5}
            style={{
              width: '100%', padding: '10px',
              borderRadius: '8px', border: '1px solid #ddd',
              fontSize: '1rem', fontFamily: 'Georgia, serif',
              resize: 'vertical', boxSizing: 'border-box',
              background: isViewing ? '#f9f9f9' : 'white'
            }}
          />

          <AnimatePresence>
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                style={{ color: '#e05', margin: '10px 0 0', fontSize: '0.88rem' }}
              >
                {error}
              </motion.p>
            )}
          </AnimatePresence>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '16px' }}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onClose}
              style={{
                padding: '10px 20px', borderRadius: '8px',
                border: '1px solid #ddd', background: 'white',
                cursor: 'pointer', fontSize: '0.95rem'
              }}
            >
              Close
            </motion.button>

            {!isViewing && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSave}
                disabled={saving}
                style={{
                  padding: '10px 20px', borderRadius: '8px',
                  border: 'none', background: '#4a90d9',
                  color: 'white', cursor: 'pointer', fontSize: '0.95rem'
                }}
              >
                {saving ? 'Saving...' : 'Pin it 📌'}
              </motion.button>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default NoteModal