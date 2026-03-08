import React, { useRef, useState } from 'react'

/**
 * Example 7: Uncontrolled Forms with useRef
 * Alternative to controlled components for form handling
 */
function UncontrolledForm() {
  const nameRef = useRef(null)
  const emailRef = useRef(null)
  const passwordRef = useRef(null)
  const genderRef = useRef(null)
  const agreeRef = useRef(null)
  const [submittedData, setSubmittedData] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const formData = {
      name: nameRef.current.value,
      email: emailRef.current.value,
      password: passwordRef.current.value,
      gender: genderRef.current.value,
      agreed: agreeRef.current.checked,
      timestamp: new Date().toLocaleString()
    }

    setSubmittedData(formData)
  }

  const clearForm = () => {
    nameRef.current.value = ''
    emailRef.current.value = ''
    passwordRef.current.value = ''
    genderRef.current.value = ''
    agreeRef.current.checked = false
    setSubmittedData(null)
  }

  const focusFirstInput = () => {
    nameRef.current.focus()
  }

  return (
    <div className="example-card">
      <h2>Example 7: Uncontrolled Forms</h2>
      <div className="theory">
        <h3>📚 Concept:</h3>
        <p>Two ways to handle forms in React:</p>
        <div className="comparison-grid">
          <div className="comparison-col">
            <h4>Controlled</h4>
            <code>
              const [value, setValue] = useState('')<br/>
              &lt;input value=&#123;value&#125; onChange=&#123;e =&gt; setValue(e.target.value)&#125; /&gt;
            </code>
            <p>✅ React controls value</p>
            <p>✅ Re-renders on change</p>
          </div>
          <div className="comparison-col">
            <h4>Uncontrolled</h4>
            <code>
              const inputRef = useRef()<br/>
              &lt;input ref=&#123;inputRef&#125; /&gt;<br/>
              // Access: inputRef.current.value
            </code>
            <p>✅ DOM controls value</p>
            <p>✅ No re-renders</p>
          </div>
        </div>
      </div>

      <div className="demo">
        <h3>🎬 Demo:</h3>
        
        <form onSubmit={handleSubmit} className="demo-form">
          <div className="form-group">
            <label htmlFor="name">Name:</label>
            <input
              id="name"
              ref={nameRef}
              type="text"
              placeholder="Enter your name"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email:</label>
            <input
              id="email"
              ref={emailRef}
              type="email"
              placeholder="Enter your email"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password:</label>
            <input
              id="password"
              ref={passwordRef}
              type="password"
              placeholder="Enter password"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="gender">Gender:</label>
            <select id="gender" ref={genderRef} className="form-input">
              <option value="">Select...</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="form-group checkbox-group">
            <label>
              <input
                ref={agreeRef}
                type="checkbox"
              />
              I agree to terms and conditions
            </label>
          </div>

          <div className="button-group">
            <button type="submit" className="btn btn-success">
              Submit Form
            </button>
            <button type="button" onClick={clearForm} className="btn btn-warning">
              Clear Form
            </button>
            <button type="button" onClick={focusFirstInput} className="btn btn-secondary">
              Focus First Input
            </button>
          </div>
        </form>

        {submittedData && (
          <div className="submitted-data">
            <h4>✅ Submitted Data:</h4>
            <pre>{JSON.stringify(submittedData, null, 2)}</pre>
          </div>
        )}
      </div>

      <div className="interview-tips">
        <h3>💡 Interview Tips:</h3>
        <ul>
          <li><strong>Controlled:</strong> Better for validation, formatting, dynamic behavior</li>
          <li><strong>Uncontrolled:</strong> Simpler, less code, better performance for large forms</li>
          <li>Interview Q: "When to use uncontrolled?" → Simple forms, file inputs, integration with non-React code</li>
          <li>File inputs MUST be uncontrolled (security reasons)</li>
          <li>Mix both: Uncontrolled for simple fields, controlled for complex ones</li>
        </ul>
      </div>
    </div>
  )
}

export default UncontrolledForm
