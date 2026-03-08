import React, { useState, useRef, useEffect } from 'react'

/**
 * Example 2: Storing Previous Values
 * useRef persists values between renders without causing re-renders
 */
function PreviousValue() {
  const [count, setCount] = useState(0)
  const [name, setName] = useState('')
  const prevCountRef = useRef()
  const prevNameRef = useRef()

  useEffect(() => {
    prevCountRef.current = count
  }, [count])

  useEffect(() => {
    prevNameRef.current = name
  }, [name])

  return (
    <div className="example-card">
      <h2>Example 2: Storing Previous Values</h2>
      <div className="theory">
        <h3>📚 Concept:</h3>
        <p>useRef can store values that persist across renders. Perfect for tracking previous state values.</p>
        <div className="code-block">
          <code>
            const prevValueRef = useRef();<br/>
            useEffect(() =&gt; &#123;<br/>
            &nbsp;&nbsp;prevValueRef.current = value;<br/>
            &#125;, [value]);
          </code>
        </div>
      </div>

      <div className="demo">
        <h3>🎬 Demo:</h3>
        
        <div className="demo-section">
          <h4>Counter Example:</h4>
          <p className="info-text">Current Count: <strong>{count}</strong></p>
          <p className="info-text">Previous Count: <strong>{prevCountRef.current ?? 'N/A'}</strong></p>
          <p className="info-text">
            Change: {prevCountRef.current !== undefined 
              ? count - prevCountRef.current 
              : 'N/A'}
          </p>
          <div className="button-group">
            <button onClick={() => setCount(count + 1)} className="btn btn-primary">
              Increment
            </button>
            <button onClick={() => setCount(count - 1)} className="btn btn-secondary">
              Decrement
            </button>
            <button onClick={() => setCount(0)} className="btn btn-danger">
              Reset
            </button>
          </div>
        </div>

        <div className="demo-section">
          <h4>Name Input Example:</h4>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Type your name"
            className="demo-input"
          />
          <p className="info-text">Current Name: <strong>{name || 'Empty'}</strong></p>
          <p className="info-text">Previous Name: <strong>{prevNameRef.current || 'Empty'}</strong></p>
        </div>
      </div>

      <div className="interview-tips">
        <h3>💡 Interview Tips:</h3>
        <ul>
          <li>useRef doesn't trigger re-render when .current changes</li>
          <li>Perfect for comparing current vs previous values</li>
          <li>Use in useEffect to update after render</li>
          <li>Common pattern: Custom usePrevious hook</li>
        </ul>
      </div>
    </div>
  )
}

export default PreviousValue
