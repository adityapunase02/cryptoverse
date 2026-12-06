import React from 'react'

const ErrorMessage = ({ message, onRetry }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '20px', height: '70vh', textAlign: 'center', padding: '0 20px' }}>
    <p style={{ fontSize: '18px' }}>{message}</p>
    {onRetry && (
      <button
        onClick={onRetry}
        style={{ height: '2.5rem', width: '7rem', backgroundColor: 'orange', border: 'none', borderRadius: '10px', fontWeight: 'bold', cursor: 'pointer' }}
      >
        Retry
      </button>
    )}
  </div>
)

export default ErrorMessage
