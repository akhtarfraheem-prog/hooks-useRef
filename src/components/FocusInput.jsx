import React, { useRef } from 'react'

/**
 * Example 1: DOM Element Access and Manipulation
 * Most common useRef use case - focusing input elements
 */
function FocusInput() {
  const inputRef = useRef(null)
  const textareaRef = useRef(null)

  const focusInput = () => {
    inputRef.current.focus()
    inputRef.current.style.backgroundColor = '#fff3cd'
  }

  const focusTextarea = () => {
    textareaRef.current.focus()
    textareaRef.current.style.backgroundColor = '#d1ecf1'
  }

  const clearInputs = () => {
    inputRef.current.value = ''
    textareaRef.current.value = ''
    inputRef.current.style.backgroundColor = ''
    textareaRef.current.style.backgroundColor = ''
  }

  return (
    <div className="example-card">
      <h2>Example 1: DOM Element Access</h2>
      <div className="theory">
        <h3>📚 Concept:</h3>
        <p>useRef gives you direct access to DOM elements, similar to document.getElementById() in vanilla JavaScript.</p>
        <div className="code-block">
          <code>
            const inputRef = useRef(null);<br/>
            &lt;input ref=&#123;inputRef&#125; /&gt;<br/>
            inputRef.current.focus(); // Direct DOM access
          </code>
        </div>
      </div>

      <div className="demo">
        <h3>🎬 Demo:</h3>
        <div className="input-group">
          <input
            ref={inputRef}
            type="text"
            placeholder="Click button to focus this input"
            className="demo-input"
          />
          <button onClick={focusInput} className="btn btn-primary">
            Focus Input
          </button>
        </div>

        <div className="input-group">
          <textarea
            ref={textareaRef}
            placeholder="Click button to focus this textarea"
            className="demo-textarea"
            rows="4"
          />
          <button onClick={focusTextarea} className="btn btn-secondary">
            Focus Textarea
          </button>
        </div>

        <button onClick={clearInputs} className="btn btn-danger">
          Clear All
        </button>
      </div>

      <div className="interview-tips">
        <h3>💡 Interview Tips:</h3>
        <ul>
          <li>useRef returns an object: <code>&#123; current: null &#125;</code></li>
          <li>The .current property holds the actual DOM element</li>
          <li>Use when you need to imperatively interact with DOM</li>
          <li>Common use: Auto-focus on mount, scroll to element, etc.</li>
        </ul>
      </div>
    </div>
  )
}

export default FocusInput
