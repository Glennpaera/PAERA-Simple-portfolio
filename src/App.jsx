import { useState } from 'react'
import pic1 from './assets/paera.jpg'
import './App.css'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="App">
      <div className="profile-container">
        <div className="profile-card">
          {/* Profile Picture */}
          <div className="profile-picture">
            <img src={pic1 } alt="Profile Picture" />
          </div>

          {/* Name */}
          <h1 className="profile-name">Glenn Paera</h1>

          {/* Age */}
          <div className="profile-age">
            <span className="age-label">Age:</span>
            <span className="age-value">25</span>
          </div>

          {/* Location/Address */}
          <div className="profile-location">
            <span className="location-label">Location:</span>
            <span className="location-value">Valencia</span>
          </div>

          {/* About Yourself */}
          <div className="about-section">
            <h3>About Me</h3>
            <p>
              I'm a passionate web developer who loves creating beautiful 
              and functional user interfaces. I enjoy learning new technologies 
              and solving complex problems.
            </p>
          </div>

          {/* Favorite Hobbies */}
          <div className="hobbies-section">
            <h3>Favorite Hobbies</h3>
            <ul>
              <li>🎮 Video Gaming</li>
              <li>🏃‍♂️ Running</li>
            </ul>
          </div>

          {/* Favorite Food */}
          <div className="food-section">
            <h3>Favorite Food</h3>
            <p>🍕 Pizza - Extra cheese, pepperoni, and mushrooms!</p>
          </div>
        </div>
      </div>
    </div>
    
    </>
  )
}

export default App
