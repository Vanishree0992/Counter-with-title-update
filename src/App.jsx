import React from 'react'
import Counter from './components/Counter'

export default function App() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'grid',
      placeItems: 'center',
      fontFamily: 'Inter, system-ui, -apple-system, "Segoe UI", Roboto'
    }}>
      <div style={{
        width: 380,
        padding: 24,
        borderRadius: 12,
        background: 'white',
        boxShadow: '0 8px 30px rgba(2,6,23,0.06)'
      }}>
        <h1 style={{ margin: 0, marginBottom: 12, fontSize: 20, textAlign: 'center' }}>
          Counter — updates document title
        </h1>
        <Counter initial={0} />
      </div>
    </div>
  )
}
