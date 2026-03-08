import React, { useState, useRef } from 'react'

/**
 * Example 4: useRef vs useState Comparison
 * Critical interview concept - understanding when to use each
 */
function RefVsState() {
  const [stateCount, setStateCount] = useState(0)
  const refCount = useRef(0)
  const [renderCount, setRenderCount] = useState(0)

  const incrementState = () => {
    setStateCount(stateCount + 1)
  }

  const incrementRef = () => {
    refCount.current = refCount.current + 1
    // Force re-render to see updated ref value
    setRenderCount(renderCount + 1)
  }

  const incrementRefSilent = () => {
    refCount.current = refCount.current + 1
    // No re-render triggered!
  }

  return (
    <div className="example-card">
      <h2>Example 4: useRef vs useState</h2>
      <div className="theory">
        <h3>📚 Concept:</h3>
        <p>This is a CRITICAL interview question! Understanding the difference is essential.</p>
        <div className="comparison-grid">
          <div className="comparison-col">
            <h4>useState</h4>
            <ul>
              <li>✅ Triggers re-render</li>
              <li>✅ For UI display data</li>
              <li>✅ Immutable updates</li>
              <li>✅ Async updates</li>
            </ul>
          </div>
          <div className="comparison-col">
            <h4>useRef</h4>
            <ul>
              <li>✅ No re-render</li>
              <li>✅ For internal data</li>
              <li>✅ Mutable .current</li>
              <li>✅ Sync updates</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="demo">
        <h3>🎬 Demo:</h3>
        <div className="demo-grid">
          <div className="demo-box state-box">
            <h4>useState Counter</h4>
            <p className="big-number">{stateCount}</p>
            <button onClick={incrementState} className="btn btn-primary">
              Increment (Triggers Re-render)
            </button>
            <p className="note">✨ Component re-renders immediately</p>
          </div>

          <div className="demo-box ref-box">
            <h4>useRef Counter</h4>
            <p className="big-number">{refCount.current}</p>
            <button onClick={incrementRef} className="btn btn-secondary">
              Increment (Force Update)
            </button>
            <button onClick={incrementRefSilent} className="btn btn-warning">
              Increment (Silent)
            </button>
            <p className="note">⚠️ Silent update doesn't show until forced re-render</p>
          </div>
        </div>

        <div className="render-counter">
          <strong>Total Renders: {renderCount}</strong>
          <p className="note">Notice: useState always increases this, useRef "silent" doesn't</p>
        </div>
      </div>

      <div className="interview-tips">
        <h3>💡 Interview Tips:</h3>
        <ul>
          <li><strong>useState:</strong> When you need the UI to update</li>
          <li><strong>useRef:</strong> When you need to store data without UI updates</li>
          <li>useRef.current mutations don't trigger re-renders</li>
          <li>Common mistake: Using useRef for UI display data</li>
          <li>Remember: "Ref for reference, State for display"</li>
        </ul>
      </div>
    </div>
  )
}

export default RefVsState
