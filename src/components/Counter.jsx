import React, { useEffect, useState } from 'react'

export default function Counter({ initial = 0 }) {
  const [count, setCount] = useState(initial)

  // keep original title to restore on unmount
  useEffect(() => {
    const originalTitle = document.title
    return () => {
      document.title = originalTitle
    }
  }, [])

  // update document.title whenever `count` changes
  useEffect(() => {
    document.title = `Count: ${count}`
  }, [count])

  function increment() {
    setCount(c => c + 1)
  }

  function decrement() {
    setCount(c => c - 1)
  }

  function reset() {
    setCount(0)
  }

  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ fontSize: 56, fontWeight: 700, marginBottom: 12 }}>{count}</div>

      <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
        <button onClick={decrement} style={secondaryButton}>−</button>
        <button onClick={increment} style={primaryButton}>+</button>
        <button onClick={reset} style={secondaryButton}>Reset</button>
      </div>

      <p style={{ marginTop: 12, color: '#6b7280' }}>
        The browser tab title updates to show the current count.
      </p>
    </div>
  )
}

const primaryButton = {
  padding: '10px 18px',
  borderRadius: 8,
  border: 'none',
  cursor: 'pointer',
  fontSize: 18,
  background: '#2563eb',
  color: 'white',
  boxShadow: '0 8px 20px rgba(37,99,235,0.12)'
}

const secondaryButton = {
  padding: '10px 14px',
  borderRadius: 8,
  border: '1px solid #e6eef8',
  cursor: 'pointer',
  fontSize: 16,
  background: 'white'
}
