import React, { useRef, useState } from 'react'

/**
 * Example 5: Measuring DOM Elements
 * Get element dimensions, positions without causing re-renders
 */
function DomMeasurement() {
  const boxRef = useRef(null)
  const [measurements, setMeasurements] = useState(null)
  const [boxSize, setBoxSize] = useState('medium')

  const measureElement = () => {
    if (boxRef.current) {
      const rect = boxRef.current.getBoundingClientRect()
      const computed = window.getComputedStyle(boxRef.current)
      
      setMeasurements({
        width: rect.width,
        height: rect.height,
        top: rect.top,
        left: rect.left,
        backgroundColor: computed.backgroundColor,
        scrollWidth: boxRef.current.scrollWidth,
        scrollHeight: boxRef.current.scrollHeight,
      })
    }
  }

  const scrollToBox = () => {
    boxRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  const changeBoxSize = (size) => {
    setBoxSize(size)
    // Auto-measure after size change
    setTimeout(measureElement, 100)
  }

  return (
    <div className="example-card">
      <h2>Example 5: DOM Measurements</h2>
      <div className="theory">
        <h3>📚 Concept:</h3>
        <p>Access element properties like dimensions, position, computed styles without querySelector.</p>
        <div className="code-block">
          <code>
            const boxRef = useRef(null);<br/>
            const rect = boxRef.current.getBoundingClientRect();<br/>
            const width = rect.width;
          </code>
        </div>
      </div>

      <div className="demo">
        <h3>🎬 Demo:</h3>
        
        <div className="button-group">
          <button onClick={() => changeBoxSize('small')} className="btn btn-primary">
            Small Box
          </button>
          <button onClick={() => changeBoxSize('medium')} className="btn btn-primary">
            Medium Box
          </button>
          <button onClick={() => changeBoxSize('large')} className="btn btn-primary">
            Large Box
          </button>
        </div>

        <div 
          ref={boxRef} 
          className={`measured-box ${boxSize}`}
        >
          <p>📦 Measured Element</p>
          <p>Current size: <strong>{boxSize}</strong></p>
        </div>

        <div className="button-group">
          <button onClick={measureElement} className="btn btn-success">
            📏 Measure Element
          </button>
          <button onClick={scrollToBox} className="btn btn-secondary">
            🎯 Scroll to Element
          </button>
        </div>

        {measurements && (
          <div className="measurements-display">
            <h4>📊 Measurements:</h4>
            <div className="measurement-grid">
              <div className="measurement-item">
                <span className="label">Width:</span>
                <span className="value">{measurements.width.toFixed(2)}px</span>
              </div>
              <div className="measurement-item">
                <span className="label">Height:</span>
                <span className="value">{measurements.height.toFixed(2)}px</span>
              </div>
              <div className="measurement-item">
                <span className="label">Top Position:</span>
                <span className="value">{measurements.top.toFixed(2)}px</span>
              </div>
              <div className="measurement-item">
                <span className="label">Left Position:</span>
                <span className="value">{measurements.left.toFixed(2)}px</span>
              </div>
              <div className="measurement-item">
                <span className="label">Background:</span>
                <span className="value">{measurements.backgroundColor}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="interview-tips">
        <h3>💡 Interview Tips:</h3>
        <ul>
          <li>Use getBoundingClientRect() for position and size</li>
          <li>Access computed styles with window.getComputedStyle()</li>
          <li>Useful for animations, tooltips, modals positioning</li>
          <li>Can trigger reflow - use sparingly in hot paths</li>
        </ul>
      </div>
    </div>
  )
}

export default DomMeasurement
