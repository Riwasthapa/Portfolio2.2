
import "./App.css";

function App() {
  return (
    <main>
        <nav className="navbar">
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>
      {/* Hero section */}
    <section className="hero">
        <video autoPlay muted loop playsInline className="background-video">
            <source src="/video/video.mp4" type="video/mp4" />
        </video>
        <div class="hero-available">
            <div class="dot">"Open to contribution"</div>
        </div>
        <div className="hero-content">
            <h1>Riwas Thapa</h1>
            <p>Developer | AI/ML Enthusiast | Open to Contributions</p>
        </div>
    </section>


      {/* Contact section */}
      <section className="contact">
        <h1>Let's build something together.</h1>
        <p>Have an idea? Let's make it happen.</p>
      </section>
    </main>
  );
}

export default App;
