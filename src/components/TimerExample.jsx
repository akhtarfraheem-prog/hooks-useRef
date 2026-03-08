import React, { useState, useRef } from 'react'

/**
 * Example 3: Managing Timers and Intervals
 * useRef stores timer IDs to clear them later
 */
function TimerExample() {
  const [seconds, setSeconds] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const intervalRef = useRef(null)
  const startTimeRef = useRef(null)

  const startTimer = () => {
    if (isRunning) return
    
    setIsRunning(true)
    startTimeRef.current = Date.now() - seconds * 1000
    
    intervalRef.current = setInterval(() => {
      setSeconds(Math.floor((Date.now() - startTimeRef.current) / 1000))
    }, 100)
  }

  const pauseTimer = () => {
    if (!isRunning) return
    
    setIsRunning(false)
    clearInterval(intervalRef.current)
  }

  const resetTimer = () => {
    setIsRunning(false)
    clearInterval(intervalRef.current)
    setSeconds(0)
  }

  const formatTime = (totalSeconds) => {
    const minutes = Math.floor(totalSeconds / 60)
    const secs = totalSeconds % 60
    return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
  }

  return (
    <div className="example-card">
      <h2>Example 3: Timer Management with useRef</h2>
      <div className="theory">
        <h3>📚 Concept:</h3>
        <p>Store timer/interval IDs in useRef to clear them later. If you used useState, clearing would cause unnecessary re-renders.</p>
        <div className="code-block">
          <code>
            const intervalRef = useRef(null);<br/>
            intervalRef.current = setInterval(...);<br/>
            clearInterval(intervalRef.current);
          </code>
        </div>
      </div>

      <div className="demo">
        <h3>🎬 Demo:</h3>
        <div className="timer-display">
          <div className="timer-value">{formatTime(seconds)}</div>
          <div className="timer-status">
            Status: <span className={isRunning ? 'status-running' : 'status-paused'}>
              {isRunning ? '▶ Running' : '⏸ Paused'}
            </span>
          </div>
        </div>

        <div className="button-group">
          <button 
            onClick={startTimer} 
            className="btn btn-success"
            disabled={isRunning}
          >
            ▶ Start
          </button>
          <button 
            onClick={pauseTimer} 
            className="btn btn-warning"
            disabled={!isRunning}
          >
            ⏸ Pause
          </button>
          <button 
            onClick={resetTimer} 
            className="btn btn-danger"
          >
            ⏹ Reset
          </button>
        </div>

        <div className="info-box">
          <p><strong>Why useRef?</strong></p>
          <p>The interval ID needs to persist between renders but shouldn't trigger re-renders when stored.</p>
        </div>
      </div>

      <div className="interview-tips">
        <h3>💡 Interview Tips:</h3>
        <ul>
          <li>Always clear intervals/timeouts in cleanup or on unmount</li>
          <li>useRef prevents losing the interval ID on re-renders</li>
          <li>useState would cause re-render when storing ID (unnecessary)</li>
          <li>Don't forget: <code>return () =&gt; clearInterval(ref.current)</code> in useEffect</li>
        </ul>
      </div>
    </div>
  )
}

export default TimerExample
