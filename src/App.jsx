import React, { useState } from 'react'
import FocusInput from './components/FocusInput'
import PreviousValue from './components/PreviousValue'
import TimerExample from './components/TimerExample'
import RefVsState from './components/RefVsState'
import DomMeasurement from './components/DomMeasurement'
import VideoPlayer from './components/VideoPlayer'
import UncontrolledForm from './components/UncontrolledForm'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('focus')

  const examples = [
    { id: 'focus', label: '1. Focus Input', component: FocusInput },
    { id: 'previous', label: '2. Previous Value', component: PreviousValue },
    { id: 'timer', label: '3. Timer/Interval', component: TimerExample },
    { id: 'comparison', label: '4. useRef vs useState', component: RefVsState },
    { id: 'measurement', label: '5. DOM Measurement', component: DomMeasurement },
    { id: 'video', label: '6. Video Controller', component: VideoPlayer },
    { id: 'form', label: '7. Uncontrolled Form', component: UncontrolledForm },
  ]

  const ActiveComponent = examples.find(ex => ex.id === activeTab)?.component

  return (
    <div className="app">
      <header className="header">
        <h1>🎯 useRef Hook - Interview Mastery</h1>
        <p className="subtitle">Master all useRef concepts with practical examples</p>
      </header>

      <nav className="tabs">
        {examples.map(example => (
          <button
            key={example.id}
            className={`tab ${activeTab === example.id ? 'active' : ''}`}
            onClick={() => setActiveTab(example.id)}
          >
            {example.label}
          </button>
        ))}
      </nav>

      <main className="content">
        {ActiveComponent && <ActiveComponent />}
      </main>

      <footer className="footer">
        <div className="key-points">
          <h3>🔑 Key Interview Points about useRef:</h3>
          <ul>
            <li>✅ <strong>Persists values</strong> between renders without causing re-renders</li>
            <li>✅ <strong>Returns a mutable object</strong> with a .current property</li>
            <li>✅ <strong>Direct DOM access</strong> - like getElementById in vanilla JS</li>
            <li>✅ <strong>Storing mutable values</strong> - timers, previous values, etc.</li>
            <li>✅ <strong>Doesn't trigger re-renders</strong> when .current changes (unlike useState)</li>
            <li>✅ <strong>Initialized once</strong> - same ref object across all renders</li>
          </ul>
        </div>
      </footer>
    </div>
  )
}

export default App
