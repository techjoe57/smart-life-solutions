// import { useState } from 'react'
import './App.css'

function App() {

  return (
    <div className="sls-container">
      {/* Navigation Area & Branding */}
      <header className="sls-header">
        <h1>Smart Life Solutions (SLS)</h1>
        <nav>
          <a href="#study-hub">Study Hub</a>
          <a href="#mentorship">Mentorship</a>
          <a href="#jobs-gigs">Jobs &amp; Gigs</a>
        </nav>
      </header>

      {/* Welcome Section */}
      <main>
        <section className="sls-welcome">
          <h2>Welcome to Smart Life Solutions</h2>
          <p>Your all-in-one platform for growth, learning, and opportunity</p>
        </section>

        {/* Feature Placeholders */}
        <section className="sls-sections">
          <div id="study-hub" className="sls-card">
            <h3>Study Hub</h3>
            <p>Access curated learning resources and study tools. (Coming Soon)</p>
            <a href="#study-hub">Explore Study Hub </a>
          </div>

          <div id="mentorship" className="sls-card">
            <h3>Mentorship</h3>
            <p>Connect with experienced mentors for guidance. (Coming Soon)</p>
            <a href="#mentorship">Find a Mentor</a>
          </div>

          <div id="jobs-gigs" className="sls-card">
            <h3>Jobs &amp; Gigs</h3>
            <p>Discover full-time roles and freelance opportunities. (Coming Soon)</p>
            <a href="#jobs-gigs">Browse Opportunities</a>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App
