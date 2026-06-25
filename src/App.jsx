import "./App.css";

export default function App() {
  return (
    <>
      <nav className="navbar">
        <div className="logo">EduNova</div>

        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#courses">Courses</a>
          <a href="#reviews">Reviews</a>
          <a href="#contact">Contact</a>
        </div>

        <button className="btn">Get Started</button>
      </nav>

      <section className="hero">
        <h1>
          Learn Smarter.
          <br />
          <span>Grow Faster.</span>
        </h1>

        <p>
          Interactive courses, AI-powered learning,
          and career-focused education for students.
        </p>

        <div className="hero-buttons">
          <button className="btn">
            Start Learning
          </button>

          <button className="btn-outline">
            Explore Courses
          </button>
        </div>
      </section>

      <section id="features" className="section">
        <h2>Why Choose EduNova?</h2>

        <div className="cards">
          <div className="card">
            <h3>🎓 Expert Mentors</h3>
            <p>Learn from industry professionals.</p>
          </div>

          <div className="card">
            <h3>🤖 AI Assistant</h3>
            <p>Get personalized learning support.</p>
          </div>

          <div className="card">
            <h3>🏆 Certifications</h3>
            <p>Earn certificates and boost your career.</p>
          </div>
        </div>
      </section>

      <section id="courses" className="section gray">
        <h2>Popular Courses</h2>

        <div className="cards">
          <div className="card">Web Development</div>
          <div className="card">Data Science</div>
          <div className="card">AI & Machine Learning</div>
        </div>
      </section>

      <section id="reviews" className="section">
        <h2>Student Reviews</h2>

        <div className="cards">
          <div className="card">
            ⭐⭐⭐⭐⭐
            <p>
              Helped me land my first internship.
            </p>
          </div>

          <div className="card">
            ⭐⭐⭐⭐⭐
            <p>
              Easy to understand and beginner friendly.
            </p>
          </div>
        </div>
      </section>

      <section id="contact" className="section gray">
        <h2>Contact Us</h2>

        <p>Email: support@edunova.com</p>
        <p>Phone: +91 XXXXX XXXXX</p>
      </section>

      <footer>
        © 2026 EduNova. All Rights Reserved.
      </footer>
    </>
  );
}