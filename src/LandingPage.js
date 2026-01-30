import React, { useEffect, useState } from "react";

export default function LandingPage() {
  const [projects, setProjects] = useState([]);
  const [clients, setClients] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/projects")
      .then(res => res.json())
      .then(setProjects);

    fetch("http://localhost:5000/api/clients")
      .then(res => res.json())
      .then(setClients);
  }, []);

  const submitContact = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    await fetch("http://localhost:5000/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    alert("Submitted");
    e.target.reset();
  };

  const subscribe = async (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    await fetch("http://localhost:5000/api/subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email })
    });
    alert("Subscribed");
    e.target.reset();
  };

  return (
    <>
      {/* Navbar */}
      <div className="navbar">
        <div className="logo">Real Trust</div>
        <div className="nav-links">
          <a href="#projects">Projects</a>
          <a href="#clients">Clients</a>
          <a href="#contact">Contact</a>
          <button className="btn-primary">Contact Us</button>
        </div>
      </div>

      {/* Hero */}
      <div className="hero">
        <h1>Consultation, Design & Marketing</h1>

        <form className="contact-box" onSubmit={submitContact}>
          <h3>Get Free Consultation</h3>
          <input name="fullName" placeholder="Full Name" required />
          <input name="email" placeholder="Email" required />
          <input name="mobile" placeholder="Mobile" required />
          <input name="city" placeholder="City" required />
          <button className="btn-primary">Get Quick Quote</button>
        </form>
      </div>

      {/* Projects */}
      <div id="projects" className="section">
        <h2>Our Projects</h2>
        <div className="grid">
          {projects.map(p => (
            <div key={p._id} className="card">
              <img src={p.image || "https://via.placeholder.com/300"} alt="" />
              <div className="card-body">
                <h4>{p.name}</h4>
                <p>{p.description}</p>
                <button className="btn-primary">Read More</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Clients */}
      <div id="clients" className="section">
        <h2>Happy Clients</h2>
        <div className="grid">
          {clients.map(c => (
            <div key={c._id} className="card testimonial">
              <div className="card-body">
                <img src={c.image || "https://via.placeholder.com/150"} alt="" />
                <p>{c.description}</p>
                <b>{c.name}</b>
                <div>{c.designation}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Newsletter */}
      <div className="newsletter">
        <h2>Subscribe to Newsletter</h2>
        <form onSubmit={subscribe}>
          <input name="email" placeholder="Enter email" required />
          <button className="btn-primary">Subscribe</button>
        </form>
      </div>
    </>
  );
}
