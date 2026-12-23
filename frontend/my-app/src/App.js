
import React, { useState } from "react";
import "./App.css";

import logo from "./assets/swayamdeep-logo.jpeg";
import product from "./assets/safe-vibe-product.jpeg";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const phoneNumber = "919657826715";

  const closeMenu = () => setMenuOpen(false);

  const handleContact = (e) => {
    e.preventDefault();

    const form = new FormData(e.target);
    const name = form.get("name");
    const phone = form.get("phone");
    const subject = form.get("subject");
    const message = form.get("message");

    const text = `Hello Swayamdeep Foundation!

Name: ${name}
Phone: ${phone}
Enquiry: ${subject}
Message: ${message}`;

    window.open(
      `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  };

  return (
    <div className="website">

      {/* NAVIGATION */}
      <header className="navbar">
        <div className="nav-container">

          <a href="#home" className="brand" onClick={closeMenu}>
            <img src={logo} alt="Swayamdeep Foundation" />
            <div className="brand-name">
              <strong>Swayamdeep</strong>
              <span>FOUNDATION</span>
            </div>
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="#about" onClick={closeMenu}>About Us</a>
            <a href="#programs" onClick={closeMenu}>Our Schemes</a>
            <a href="#employment" onClick={closeMenu}>Join Our Team</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>

            <a href="/login" className="nav-login mobile-login">
              Login / Sign Up <span>↗</span>
            </a>
          </nav>

          <a href="/login" className="nav-login desktop-login">
            Login / Sign Up <span>↗</span>
          </a>

        </div>
      </header>

      <main>

        {/* HERO SECTION */}
        <section className="hero" id="home">

          <div className="hero-background-circle circle-one"></div>
          <div className="hero-background-circle circle-two"></div>

          <div className="hero-container">

            <div className="hero-content">

              <div className="eyebrow">
                <span className="eyebrow-dot"></span>
                A FOUNDATION FOR WOMEN & COMMUNITY
              </div>

              <h1>
                Empowering Women.
                <br />
                <span>Enriching Lives.</span>
                <br />
                Building a Better Tomorrow.
              </h1>

              <p>
                Creating opportunities for women, making menstrual
                hygiene affordable, and bringing positive change
                to communities — one household at a time.
              </p>

              <div className="hero-buttons">
                <a href="#about" className="btn-primary">
                  Discover Our Mission <span>→</span>
                </a>

                <a href="#programs" className="btn-outline">
                  Explore Our Schemes
                </a>
              </div>

              <div className="hero-trust">
                <span className="trust-icon">✦</span>
                <span>Women Empowerment</span>
                <span className="trust-separator">•</span>
                <span>Affordable Healthcare</span>
              </div>

            </div>

            <div className="hero-visual">

              <div className="hero-yellow-shape"></div>

              <div className="hero-image-card">
                <img src={product} alt="Safe Vibe sanitary pads by Swayamdeep Foundation" />

                <div className="image-label">
                  <span className="image-label-icon">♡</span>
                  <div>
                    <strong>Safe Vibe</strong>
                    <p>Affordable menstrual hygiene</p>
                  </div>
                </div>
              </div>

              <div className="hero-floating-card">
                <div className="floating-symbol">✦</div>
                <div>
                  <strong>Women Supporting Women</strong>
                  <p>Creating opportunities together</p>
                </div>
              </div>

            </div>

          </div>

          <div className="hero-bottom">
            <span>स्वयंदीप फाउंडेशन</span>
            <span>Lighting the path towards empowerment</span>
          </div>

        </section>

        {/* INTRODUCTION / ABOUT */}
        <section className="about-section section-padding" id="about">

          <div className="section-heading">
            <span className="section-kicker">ABOUT SWAYAMDEEP</span>
            <h2>
              Creating a Society Where
              <span> Every Woman Can Thrive.</span>
            </h2>
            <p>
              Swayamdeep Foundation, based in Bhandara, Maharashtra,
              is committed to women's economic development, menstrual
              hygiene, healthcare, education and social welfare.
            </p>
          </div>

          <div className="about-content">

            <div className="about-image">
              <div className="about-image-decoration"></div>
              <img src={logo} alt="Swayamdeep Foundation logo" />
              <div className="about-image-caption">
                <strong>स्वयंदीप</strong>
                <span>A light of hope and opportunity</span>
              </div>
            </div>

            <div className="about-text">

              <span className="section-kicker">OUR PURPOSE</span>

              <h3>
                Small Steps.
                <span> Meaningful Change.</span>
              </h3>

              <p>
                We believe that every woman deserves dignity,
                healthcare and the opportunity to become
                financially independent.
              </p>

              <p>
                Through our community-based initiatives, we work
                towards making sanitary pads affordable and
                accessible while creating employment opportunities
                for women through our District Coordinator,
                Taluka Coordinator and Dishasakhi network.
              </p>

              <p>
                Our commitment also extends to education,
                senior citizen healthcare and environmental
                protection.
              </p>

              <a href="#programs" className="text-link">
                Explore Our Initiatives <span>→</span>
              </a>

            </div>

          </div>

          <div className="values-grid">

            <div className="value-item">
              <span className="value-icon yellow-icon">♡</span>
              <div>
                <h4>Women's Health</h4>
                <p>Promoting affordable menstrual hygiene.</p>
              </div>
            </div>

            <div className="value-item">
              <span className="value-icon blue-icon">✦</span>
              <div>
                <h4>Employment</h4>
                <p>Creating opportunities for women.</p>
              </div>
            </div>

            <div className="value-item">
              <span className="value-icon red-icon">⌂</span>
              <div>
                <h4>Social Welfare</h4>
                <p>Supporting communities and families.</p>
              </div>
            </div>

          </div>

        </section>

        {/* SAFE VIBE PRODUCT SECTION */}
        <section className="product-section" id="safe-vibe">

          <div className="product-container">

            <div className="product-visual">
              <div className="product-circle"></div>
              <img src={product} alt="Safe Vibe sanitary pad product" />
              <span className="product-sticker">
                SAFE VIBE
                <small>By Swayamdeep Foundation</small>
              </span>
            </div>

            <div className="product-content">

              <span className="section-kicker product-kicker">
                OUR MENSTRUAL HYGIENE INITIATIVE
              </span>

              <h2>
                Every Woman Deserves
                <span> Comfort and Dignity.</span>
              </h2>

              <p>
                Introducing Safe Vibe, the sanitary pad brand
                associated with Swayamdeep Foundation. Our aim
                is to make menstrual hygiene products accessible
                at affordable prices, especially for women and
                girls who need them.
              </p>

              <div className="product-features">

                <div>
                  <span>01</span>
                  <p>
                    <strong>Affordable Access</strong>
                    <small>Subsidized pricing to reduce the cost burden.</small>
                  </p>
                </div>

                <div>
                  <span>02</span>
                  <p>
                    <strong>Household Reach</strong>
                    <small>Making products accessible through our women-led network.</small>
                  </p>
                </div>

                <div>
                  <span>03</span>
                  <p>
                    <strong>Health Awareness</strong>
                    <small>Encouraging conversations around menstrual hygiene.</small>
                  </p>
                </div>

              </div>

              <a href="#contact" className="btn-primary">
                Know More About Safe Vibe <span>→</span>
              </a>

            </div>

          </div>

        </section>

        {/* PROGRAMS SECTION */}
        <section className="programs-section section-padding" id="programs">

          <div className="section-heading">
            <span className="section-kicker">OUR INITIATIVES</span>

            <h2>
              Schemes That Make
              <span> a Difference.</span>
            </h2>

            <p>
              Beyond menstrual hygiene, Swayamdeep Foundation
              aims to support families through employment,
              education, healthcare and community welfare initiatives.
            </p>
          </div>

          <div className="program-grid">

            {/* PROGRAM 1 */}
            <article className="program-card program-pink">
              <div className="program-top">
                <span className="program-number">01</span>
                <span className="program-icon">♡</span>
              </div>

              <span className="program-category">WOMEN'S HEALTH</span>

              <h3>Affordable Sanitary Pad Scheme</h3>

              <p>
                Making Safe Vibe sanitary pads accessible to
                women and girls at subsidized prices, helping
                reduce the financial burden of menstrual hygiene.
              </p>

              <a href="#safe-vibe" className="program-link">
                Discover More →
              </a>
            </article>

            {/* PROGRAM 2 */}
            <article className="program-card program-yellow">
              <div className="program-top">
                <span className="program-number">02</span>
                <span className="program-icon">✦</span>
              </div>

              <span className="program-category">WOMEN EMPOWERMENT</span>

              <h3>Women Employment Initiative</h3>

              <p>
                Providing employment opportunities through
                District Coordinator, Taluka Coordinator and
                Dishasakhi positions, supporting women's
                financial independence.
              </p>

              <a href="#employment" className="program-link">
                Explore Opportunities →
              </a>
            </article>

            {/* PROGRAM 3 */}
            <article className="program-card program-blue">
              <div className="program-top">
                <span className="program-number">03</span>
                <span className="program-icon">🎁</span>
              </div>

              <span className="program-category">COMMUNITY BENEFIT</span>

              <h3>Monthly Lucky Draw Scheme</h3>

              <p>
                A monthly lucky draw initiative described in
                the foundation's promotional material, featuring
                household gifts for participating registered women.
              </p>

              <a href="#contact" className="program-link">
                Enquire About Scheme →
              </a>
            </article>

            {/* PROGRAM 4 */}
            <article className="program-card program-green">
              <div className="program-top">
                <span className="program-number">04</span>
                <span className="program-icon">🎓</span>
              </div>

              <span className="program-category">EDUCATION</span>

              <h3>Student Scholarship Support</h3>

              <p>
                Encouraging deserving students from economically
                disadvantaged backgrounds through educational
                assistance and scholarship initiatives.
              </p>

              <a href="#contact" className="program-link">
                Enquire About Scholarships →
              </a>
            </article>

            {/* PROGRAM 5 */}
            <article className="program-card program-orange">
              <div className="program-top">
                <span className="program-number">05</span>
                <span className="program-icon">✚</span>
              </div>

              <span className="program-category">HEALTHCARE</span>

              <h3>Senior Citizen Health Support</h3>

              <p>
                Supporting the health and well-being of senior
                citizens from economically disadvantaged families
                through health checkup initiatives.
              </p>

              <a href="#contact" className="program-link">
                Know More →
              </a>
            </article>

            {/* PROGRAM 6 */}
            <article className="program-card program-lavender">
              <div className="program-top">
                <span className="program-number">06</span>
                <span className="program-icon">🌿</span>
              </div>

              <span className="program-category">SOCIAL WELFARE</span>

              <h3>Community & Environment</h3>

              <p>
                Working towards environmental protection,
                community awareness and the overall development
                of society.
              </p>

              <a href="#contact" className="program-link">
                Connect With Us →
              </a>
            </article>

          </div>

          <p className="program-disclaimer">
            Scheme availability, eligibility and terms are subject
            to confirmation by Swayamdeep Foundation.
          </p>

        </section>

        {/* EMPLOYMENT SECTION */}
        <section className="employment-section" id="employment">

          <div className="employment-container">

            <div className="employment-content">

              <span className="section-kicker light-kicker">
                JOIN THE SWAYAMDEEP FAMILY
              </span>

              <h2>
                Your Work Can Create
                <span> Someone's Opportunity.</span>
              </h2>

              <p>
                We believe that empowering women with employment
                opportunities can create positive change in entire
                communities. Become a part of our women-led
                community network.
              </p>

              <div className="job-list">

                <div className="job-item">
                  <div className="job-icon">01</div>
                  <div>
                    <h4>Taluka Coordinator</h4>
                    <p>Coordinate local teams, recruit Dishasakhis
                      and monitor taluka operations.</p>
                    <strong>Advertised salary: ₹15,000/month</strong>
                  </div>
                </div>

                <div className="job-item">
                  <div className="job-icon">02</div>
                  <div>
                    <h4>Dishasakhi</h4>
                    <p>Conduct household surveys, spread menstrual
                      hygiene awareness and distribute sanitary pads.</p>
                    <strong>Advertised salary: ₹5,000/month</strong>
                  </div>
                </div>

              </div>

              <a
                href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(
                  "Hello, I am interested in employment opportunities at Swayamdeep Foundation."
                )}`}
                target="_blank"
                rel="noreferrer"
                className="employment-btn"
              >
                Enquire About Opportunities <span>↗</span>
              </a>

              <small className="salary-note">
                Salary and recruitment conditions are subject to
                confirmation by the foundation.
              </small>

            </div>

            <div className="employment-visual">
              <div className="employment-circle">
                <span>स्वयंदीप</span>
                <strong>Women Empowerment</strong>
                <small>Opportunities • Dignity • Independence</small>
              </div>

              <div className="employment-quote">
                "When women grow, communities grow."
              </div>
            </div>

          </div>

        </section>

        {/* MISSION AND VISION */}
        <section className="mission-section">

          <div className="mission-heading">
            <span className="section-kicker">WHAT DRIVES US</span>
            <h2>
              A Purpose Beyond
              <span> Today.</span>
            </h2>
          </div>

          <div className="mission-grid">

            <div className="mission-card">
              <span>OUR MISSION</span>
              <div className="mission-icon">✦</div>
              <h3>Empowerment Through Opportunity</h3>
              <p>
                To promote women's financial independence,
                make menstrual hygiene affordable and support
                communities through meaningful social initiatives.
              </p>
            </div>

            <div className="mission-card vision-card">
              <span>OUR VISION</span>
              <div className="mission-icon">◎</div>
              <h3>A Healthier and Self-Reliant Society</h3>
              <p>
                To build a society where every woman has access
                to essential hygiene products, employment
                opportunities and the resources needed for
                a dignified life.
              </p>
            </div>

          </div>

        </section>

        {/* CONTACT SECTION */}
        <section className="contact-section" id="contact">

          <div className="contact-container">

            <div className="contact-info">

              <span className="section-kicker">GET IN TOUCH</span>

              <h2>
                Let's Start a
                <span> Conversation.</span>
              </h2>

              <p>
                Want to know more about our schemes, sanitary
                products, employment opportunities or foundation
                initiatives? We would be happy to hear from you.
              </p>

              <div className="contact-detail">

                <div className="contact-icon">⌖</div>
                <div>
                  <strong>Our Location</strong>
                  <p>Bhandara, Maharashtra, India</p>
                </div>

              </div>

              <div className="contact-detail">

                <div className="contact-icon">☎</div>
                <div>
                  <strong>Contact Number</strong>
                  <a href={`tel:+${phoneNumber}`}>
                    +91 9657826715
                  </a>
                </div>

              </div>

              <div className="contact-detail">

                <div className="contact-icon">✉</div>
                <div>
                  <strong>Email</strong>
                  <p>swayamdeep.foundation.bhandara@gmail.com</p>
                </div>

              </div>

              <a
                href={`https://wa.me/${phoneNumber}`}
                target="_blank"
                rel="noreferrer"
                className="whatsapp-link"
              >
                Chat With Us on WhatsApp ↗
              </a>

            </div>

            <div className="contact-form-card">

              <div className="form-heading">
                <h3>Send Us an Enquiry</h3>
                <p>Fill in your details and connect with us.</p>
              </div>

              <form onSubmit={handleContact}>

                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Enter your full name"
                  required
                />

                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="Enter your phone number"
                  pattern="[0-9+\-\s]{10,15}"
                  required
                />

                <label htmlFor="subject">Enquiry Regarding</label>
                <select id="subject" name="subject" required defaultValue="">
                  <option value="" disabled>Select an option</option>
                  <option>Safe Vibe Sanitary Pads</option>
                  <option>Employment Opportunities</option>
                  <option>Lucky Draw Scheme</option>
                  <option>Scholarship Support</option>
                  <option>Healthcare Initiatives</option>
                  <option>Other Enquiries</option>
                </select>

                <label htmlFor="message">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  placeholder="Write your enquiry here..."
                  required
                ></textarea>

                <button type="submit" className="submit-btn">
                  Send Enquiry on WhatsApp <span>↗</span>
                </button>

                <small>
                  Your enquiry will open in WhatsApp for you to send.
                </small>

              </form>

            </div>

          </div>

        </section>

        {/* FINAL CTA */}
        <section className="final-cta">

          <div>
            <span>BE A PART OF THE CHANGE</span>
            <h2>Together, We Can Make a Difference.</h2>
            <p>Let's build a healthier, stronger and empowered society.</p>
          </div>

          <a href="/login" className="final-cta-btn">
            Access Foundation Portal ↗
          </a>

        </section>

      </main>

      {/* FOOTER */}
      <footer className="footer">

        <div className="footer-container">

          <div className="footer-about">

            <div className="footer-brand">
              <img src={logo} alt="Swayamdeep Foundation Logo" />
              <div>
                <strong>Swayamdeep Foundation</strong>
                <span>स्वयंदीप फाउंडेशन</span>
              </div>
            </div>

            <p>
              Empowering women, promoting affordable healthcare
              and creating opportunities for a better tomorrow.
            </p>

          </div>

          <div className="footer-column">
            <h4>Explore</h4>
            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#programs">Our Schemes</a>
            <a href="#employment">Employment</a>
          </div>

          <div className="footer-column">
            <h4>Our Initiatives</h4>
            <a href="#safe-vibe">Safe Vibe</a>
            <a href="#programs">Education</a>
            <a href="#programs">Healthcare</a>
            <a href="#programs">Social Welfare</a>
          </div>

          <div className="footer-column">
            <h4>Connect</h4>
            <a href="#contact">Contact Us</a>
            <a href={`tel:+${phoneNumber}`}>+91 96578 26715</a>
            <a href="/login">Login Portal</a>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Swayamdeep Foundation.
            All Rights Reserved.
          </p>
          <p>Made with purpose. Built for empowerment.</p>
        </div>

      </footer>

    </div>
  );
}

export default App;
