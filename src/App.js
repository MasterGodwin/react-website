import React from "react";
import "./App.css";

function App() {
  return (
    <div className="App">
      {/* Header */}
      <header className="header">
        <div className="logo">MyWebsite</div>
        <nav className="nav">
          <a href="#home">Home</a>
          {/* <a href="#about">About Us</a> */}
          <li> <a href="#about">About Us</a>
            <ul>
              <li><a href="#about">About</a> </li>
              <li><a href="#why">Why Choose Us</a> </li>
            </ul>  
          </li>
           
          <a href="#services">Services</a>
          <a href="#contact">Contact Us</a>
        </nav>
      </header>

      {/* Sections */}
      <section id="home" className="section home">
        <h1>Welcome to MyWebsite</h1>
        <p>Single page website example using normal CSS.</p>
      </section>

      <section id="about" className="section about">
        <h2>About Us</h2>
        <p>We provide the best services for our clients.</p>
      </section>

      <section id="services" className="section services">
        <h2>Our Services</h2>
        <ul>
          <li>Web Development</li>
          <li>Mobile App Development</li>
          <li>UI/UX Design</li>
        </ul>
      </section>

      <section id="why" className="section why">
        <h2>Why Choose Us</h2>
        <p>We deliver quality and timely solutions.</p>
      </section>

      <section id="contact" className="section contact">
        <h2>Contact Us</h2>
        <p>Email: contact@mywebsite.com</p>
        <p>Phone: +91 1234567890</p>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-row">© 2025 MyWebsite</div>
        <div className="footer-row">Privacy Policy</div>
        <div className="footer-row">Terms & Conditions</div>
        <div className="footer-row">Follow us on Social Media</div>
      </footer>
    </div>
  );
}

export default App;
