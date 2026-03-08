import React, { useRef, useState } from 'react'

/**
 * Example 6: Controlling Media Elements
 * Real-world example of useRef for video/audio control
 */
function VideoPlayer() {
  const videoRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime)
    }
  }

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration)
    }
  }

  const seekTo = (time) => {
    if (videoRef.current) {
      videoRef.current.currentTime = time
      setCurrentTime(time)
    }
  }

  const changeVolume = (volume) => {
    if (videoRef.current) {
      videoRef.current.volume = volume
    }
  }

  const changePlaybackSpeed = (speed) => {
    if (videoRef.current) {
      videoRef.current.playbackRate = speed
    }
  }

  const formatTime = (timeInSeconds) => {
    const minutes = Math.floor(timeInSeconds / 60)
    const seconds = Math.floor(timeInSeconds % 60)
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  return (
    <div className="example-card">
      <h2>Example 6: Video Player Control</h2>
      <div className="theory">
        <h3>📚 Concept:</h3>
        <p>Direct control of media elements (video/audio) using imperative methods through useRef.</p>
        <div className="code-block">
          <code>
            const videoRef = useRef(null);<br/>
            videoRef.current.play();<br/>
            videoRef.current.pause();<br/>
            videoRef.current.currentTime = 10;
          </code>
        </div>
      </div>

      <div className="demo">
        <h3>🎬 Demo:</h3>
        
        <div className="video-container">
          {/* Using a color animation instead of actual video */}
          <div 
            ref={videoRef}
            className="video-placeholder"
            onTimeUpdate={handleTimeUpdate}
            onLoadedMetadata={handleLoadedMetadata}
          >
            <div className={`video-display ${isPlaying ? 'playing' : 'paused'}`}>
              <div className="video-icon">
                {isPlaying ? '▶️' : '⏸️'}
              </div>
              <p>Video Player Simulation</p>
              <p className="time-display">
                {formatTime(currentTime)} / {duration > 0 ? formatTime(duration) : '0:00'}
              </p>
            </div>
          </div>
        </div>

        <div className="controls-panel">
          <button onClick={togglePlay} className="btn btn-primary">
            {isPlaying ? '⏸ Pause' : '▶ Play'}
          </button>
          
          <div className="control-group">
            <label>Seek:</label>
            <button onClick={() => seekTo(0)} className="btn btn-small">Start</button>
            <button onClick={() => seekTo(5)} className="btn btn-small">5s</button>
            <button onClick={() => seekTo(10)} className="btn btn-small">10s</button>
            <button onClick={() => seekTo(15)} className="btn btn-small">15s</button>
          </div>

          <div className="control-group">
            <label>Volume:</label>
            <button onClick={() => changeVolume(0)} className="btn btn-small">🔇 0%</button>
            <button onClick={() => changeVolume(0.5)} className="btn btn-small">🔉 50%</button>
            <button onClick={() => changeVolume(1)} className="btn btn-small">🔊 100%</button>
          </div>

          <div className="control-group">
            <label>Speed:</label>
            <button onClick={() => changePlaybackSpeed(0.5)} className="btn btn-small">0.5x</button>
            <button onClick={() => changePlaybackSpeed(1)} className="btn btn-small">1x</button>
            <button onClick={() => changePlaybackSpeed(1.5)} className="btn btn-small">1.5x</button>
            <button onClick={() => changePlaybackSpeed(2)} className="btn btn-small">2x</button>
          </div>
        </div>

        <div className="info-box">
          <p><strong>Note:</strong> This is a simulated player. In real apps, replace with &lt;video&gt; or &lt;audio&gt; element.</p>
        </div>
      </div>

      <div className="interview-tips">
        <h3>💡 Interview Tips:</h3>
        <ul>
          <li>Media elements have imperative APIs (play, pause, etc.)</li>
          <li>useRef is perfect for accessing these methods</li>
          <li>Common in custom video/audio players</li>
          <li>Also used for canvas, iframes, third-party widgets</li>
        </ul>
      </div>
    </div>
  )
}

export default VideoPlayer
