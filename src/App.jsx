import React, { useEffect, useState } from 'react';
import './index.css';
import ServiceDetails from './ServiceDetails';
import AboutUs from './AboutUs';
import Industries from './Industries';
import ContactUs from './ContactUs';
import Team from './Team';
import { SERVICES } from './servicesData';

const TYPEWRITER_WORDS = ["Connecting Talent.", "Building Great Teams.", "Shaping Futures."];

function App() {
  const [navScrolled, setNavScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentHash, setCurrentHash] = useState(window.location.hash || '');

  // Typewriter State
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    let timer;
    const handleType = () => {
      const i = loopNum % TYPEWRITER_WORDS.length;
      const fullText = TYPEWRITER_WORDS[i];

      setText(isDeleting ? fullText.substring(0, text.length - 1) : fullText.substring(0, text.length + 1));
      setTypingSpeed(isDeleting ? 50 : 100);

      if (!isDeleting && text === fullText) {
        setTypingSpeed(2500); // Pause before deleting
        setIsDeleting(true);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
        setTypingSpeed(800); // Pause before typing next word
      }
    };
    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);

  useEffect(() => {
    // Hard Navigation Routing (No local listeners needed besides scroll to top)
    setMobileMenuOpen(false);

    // 0. Scroll to top on refresh
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    if (window.location.hash) {
      window.history.replaceState('', document.title, window.location.pathname + window.location.search);
    }
    window.scrollTo(0, 0);

    // 1. Sticky Navbar & Scroll Top
    const handleScroll = () => {
      setNavScrolled(window.scrollY > 50);
      setShowScrollTop(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);

    // 2. Intersection Observer for Fade Animations
    const observer = new IntersectionObserver((entries, self) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          self.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    document.querySelectorAll('.fade-up, .fade-in-left, .fade-in-right').forEach(el => observer.observe(el));

    // 3. Animated Counters
    const speed = 200;
    const counterObserver = new IntersectionObserver((entries, self) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const counter = entry.target;
          const target = +counter.getAttribute('data-target');
          let count = 0;
          
          const updateCount = () => {
            const inc = target / speed;
            if (count < target) {
              count += inc;
              counter.innerText = Math.ceil(count).toLocaleString();
              setTimeout(updateCount, 20);
            } else {
              counter.innerText = target.toLocaleString() + "+";
            }
          };
          updateCount();
          self.unobserve(counter);
        }
      });
    }, { threshold: 0.5 });

    document.querySelectorAll('.counter').forEach(counter => counterObserver.observe(counter));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
      counterObserver.disconnect();
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const pathname = window.location.pathname;
  const searchParams = new URLSearchParams(window.location.search);
  
  const isServicePage = pathname.includes('service.html');
  const currentServiceId = isServicePage ? searchParams.get('id') : null;
  const selectedService = SERVICES.find(s => s.id === currentServiceId);

  const isAboutPage = pathname.includes('about.html');
  const isIndustriesPage = pathname.includes('industries.html');
  const isTeamPage = pathname.includes('team.html');
  const isContactPage = pathname.includes('contact.html');

  return (
    <>
      <nav className={`navbar ${navScrolled ? 'scrolled' : ''}`}>
        <div className="container nav-container">
          <a href="#home" className="logo">
            <div className="text-logo">
              <span className="logo-icon-k"><i className="fa-solid fa-earth-americas"></i></span>
              <span className="logo-text">Kareer Axis</span>
            </div>
          </a>
          <ul className="nav-links" style={{ display: mobileMenuOpen ? 'flex' : '' }}>
            <li><a href="/">Home</a></li>
            <li><a href="/about.html">About</a></li>
            <li className="dropdown">
              <a href="/#services">Services <i className="fa-solid fa-chevron-down dropdown-icon"></i></a>
              <ul className="dropdown-menu">
                {SERVICES.map(s => (
                  <li key={s.id}><a href={`/service.html?id=${s.id}`}>{s.title}</a></li>
                ))}
              </ul>
            </li>
            <li><a href="/industries.html">Industries</a></li>
            <li><a href="/team.html">Team</a></li>
            <li><a href="/contact.html">Contact</a></li>
          </ul>
          <div className="nav-actions">
            <a href="/contact.html" className="btn btn-outline">Post a Resume</a>
            <a href="/contact.html" className="btn btn-primary">Hire Now</a>
          </div>
          <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <i className="fa-solid fa-bars"></i>
          </button>
        </div>
      </nav>

      {isServicePage ? (
        <ServiceDetails service={selectedService} />
      ) : isAboutPage ? (
        <AboutUs />
      ) : isIndustriesPage ? (
        <Industries />
      ) : isTeamPage ? (
        <Team />
      ) : isContactPage ? (
        <ContactUs />
      ) : (
        <>
          <section className="hero" id="home">
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <h1 className="fade-up">Empowering Careers.<br /><span>{text}</span><span className="cursor-blink">|</span></h1>
          <p className="fade-up delay-100">Helping job seekers find the right opportunities and companies find the right talent to thrive.</p>
          <div className="hero-buttons fade-up delay-200">
            <a href="/#services" className="btn btn-primary btn-lg">Find Jobs <i className="fa-solid fa-arrow-right"></i></a>
            <a href="/contact.html" className="btn btn-outline btn-lg">Hire Talent <i className="fa-solid fa-building"></i></a>
          </div>
          <div className="hero-stats fade-up delay-300">
            <div className="stat-glass">
              <div className="stat-icon"><i className="fa-solid fa-users"></i></div>
              <div><h4 className="counter" data-target="15000">0</h4><p>Candidates Placed</p></div>
            </div>
            <div className="stat-glass">
              <div className="stat-icon"><i className="fa-solid fa-building-circle-check"></i></div>
              <div><h4 className="counter" data-target="500">0</h4><p>Partner Companies</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section about" id="about">
        <div className="container about-grid">
          <div className="about-image fade-in-left">
            <div className="img-wrapper">
              <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800" alt="Team" />
              <div className="experience-badge"><h2>12+</h2><p>Years of<br />Experience</p></div>
            </div>
          </div>
          <div className="about-content fade-in-right">
            <div className="section-tag">About Us</div>
            <h2 className="section-title">Your Bridge to <span>Professional Success</span></h2>
            <p className="section-desc">Kareer Axis is a premier recruitment and placement consultancy dedicated to bridging the gap between exceptional talent and forward-thinking organizations.</p>
            <ul className="about-highlights">
              <li><div className="highlight-icon"><i className="fa-solid fa-check"></i></div><div><h4>Extensive Industry Coverage</h4><p>Deep expertise across IT, Finance, Healthcare, and more.</p></div></li>
              <li><div className="highlight-icon"><i className="fa-solid fa-check"></i></div><div><h4>Proven Client Success</h4><p>98% retention rate for executive placements.</p></div></li>
              <li><div className="highlight-icon"><i className="fa-solid fa-check"></i></div><div><h4>Personalized Approach</h4><p>Tailored recruitment strategies.</p></div></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section services bg-light" id="services">
        <div className="container">
          <div className="section-header text-center fade-up"><h2 className="section-title">Comprehensive <span>Solutions</span></h2></div>
          <div className="services-grid">
            {SERVICES.map((service, index) => (
              <a href={`/service.html?id=${service.id}`} key={service.id} className={`service-poster-card fade-up delay-${(index % 3) * 100}`} style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
                <img src={service.img} alt={service.title} className="poster-img" />
                <div className="poster-content">
                  <div className="service-icon"><i className={`fa-solid ${service.icon}`}></i></div>
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="section industries" id="industries">
        <div className="container text-center fade-up">
          <div className="section-tag">Expertise</div>
          <h2 className="section-title">Industries <span>We Serve</span></h2>
          <div className="industries-grid mt-40">
            <div className="industry-item"><i className="fa-solid fa-laptop-code"></i><h4>IT</h4></div>
            <div className="industry-item"><i className="fa-solid fa-chart-pie"></i><h4>Finance</h4></div>
            <div className="industry-item"><i className="fa-solid fa-heart-pulse"></i><h4>Healthcare</h4></div>
            <div className="industry-item"><i className="fa-solid fa-bullhorn"></i><h4>Marketing</h4></div>
            <div className="industry-item"><i className="fa-solid fa-gear"></i><h4>Engineering</h4></div>
            <div className="industry-item"><i className="fa-solid fa-network-wired"></i><h4>Others</h4></div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section team bg-light" id="team">
        <div className="container">
          <div className="section-header text-center fade-up">
            <div className="section-tag">Our Experts</div>
            <h2 className="section-title">Meet the <span>Team</span></h2>
          </div>
          <div className="team-grid mt-40">
            <div className="team-card fade-up">
              <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600" alt="Sarah" />
              <div className="team-info">
                <h3>Sarah Johnson</h3>
                <p>CEO</p>
                <div className="team-socials">
                  <a href="#" aria-label="LinkedIn"><i className="fa-brands fa-linkedin"></i></a>
                  <a href="#" aria-label="Gmail"><i className="fa-solid fa-envelope"></i></a>
                </div>
              </div>
            </div>
            <div className="team-card fade-up delay-100">
              <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600" alt="Michael" />
              <div className="team-info">
                <h3>Michael Chen</h3>
                <p>VP, Hiring</p>
                <div className="team-socials">
                  <a href="#" aria-label="LinkedIn"><i className="fa-brands fa-linkedin"></i></a>
                  <a href="#" aria-label="Gmail"><i className="fa-solid fa-envelope"></i></a>
                </div>
              </div>
            </div>
            <div className="team-card fade-up delay-200">
              <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600" alt="Emily" />
              <div className="team-info">
                <h3>Emily Davis</h3>
                <p>Head of Staffing</p>
                <div className="team-socials">
                  <a href="#" aria-label="LinkedIn"><i className="fa-brands fa-linkedin"></i></a>
                  <a href="#" aria-label="Gmail"><i className="fa-solid fa-envelope"></i></a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section testimonials" id="testimonials">
        <div className="container fade-up">
          <div className="section-header text-center fade-up">
            <div className="section-tag">Success Stories</div>
            <h2 className="section-title">What They <span>Say About Us</span></h2>
          </div>
          <div className="testimonial-grid mt-40">
            <div className="testimonial-card">
              <div className="stars"><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i></div>
              <p className="quote">"Kareer Axis helped us scale our engineering team fast without compromising on quality. Exceptional service."</p>
              <div className="client-profile">
                <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150" alt="David Miller" />
                <div className="client-info">
                  <h4>David Miller</h4>
                  <span>CTO, TechNova Inc.</span>
                </div>
              </div>
            </div>
            <div className="testimonial-card fade-up delay-100">
              <div className="stars"><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i></div>
              <p className="quote">"They found the perfect VP role for my senior experience smoothly, coaching me along the entire pipeline."</p>
              <div className="client-profile">
                <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150" alt="Lisa Torres" />
                <div className="client-info">
                  <h4>Lisa Torres</h4>
                  <span>VP of Operations</span>
                </div>
              </div>
            </div>
            <div className="testimonial-card fade-up delay-200">
              <div className="stars"><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i></div>
              <p className="quote">"They understood our specific enterprise culture deeply and only sent candidates who would instantly thrive here."</p>
              <div className="client-profile">
                <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150" alt="Robert Wilson" />
                <div className="client-info">
                  <h4>Robert Wilson</h4>
                  <span>HR Director, FinCorp</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section contact bg-light" id="contact">
        <div className="container contact-grid">
          <div className="contact-info fade-in-left">
            <h2 className="section-title">Contact <span>Us</span></h2>
            <div className="info-items mt-30">
              <p><i className="fa-solid fa-envelope"></i> contact@kareeraxis.com</p>
              <p><i className="fa-solid fa-phone"></i> +1 (800) 123-4567</p>
              <p><i className="fa-solid fa-location-dot"></i> 1250 Broadway, NY 10001</p>
            </div>
          </div>
          <div className="contact-form-wrapper fade-in-right">
            <form className="contact-form" onSubmit={(e) => { e.preventDefault(); alert('Message Sent!'); }}>
              <input type="text" placeholder="Name" required />
              <input type="email" placeholder="Email" required />
              <textarea rows="4" placeholder="Message" required></textarea>
              <button type="submit" className="btn btn-primary btn-block">Send Message</button>
            </form>
          </div>
        </div>
      </section>
        </>
      )}

      <footer className="footer bg-dark text-white">
        <div className="container footer-grid">
          <div className="footer-about">
            <a href="#home" className="logo footer-logo">
              <div className="text-logo">
                <span className="logo-icon-k"><i className="fa-solid fa-earth-americas"></i></span>
                <span className="logo-text">Kareer Axis</span>
              </div>
            </a>
            <p>Empowering Careers. Connecting Talent. The premier recruitment & placement consultancy tailored for the modern workforce.</p>
            <div className="social-links mt-30">
              <a href="#" aria-label="LinkedIn" className="social-link"><i className="fa-brands fa-linkedin-in"></i></a>
              <a href="#" aria-label="Twitter" className="social-link"><i className="fa-brands fa-twitter"></i></a>
              <a href="#" aria-label="Facebook" className="social-link"><i className="fa-brands fa-facebook-f"></i></a>
            </div>
          </div>
          
          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/about.html">About Us</a></li>
              <li><a href="/#services">Services</a></li>
              <li><a href="/industries.html">Industries</a></li>
              <li><a href="/team.html">Team</a></li>
            </ul>
          </div>
          
          <div className="footer-links">
            <h4>Services</h4>
            <ul>
              {SERVICES.slice(0, 5).map(s => (
                <li key={s.id}><a href={`/service.html?id=${s.id}`}>{s.title}</a></li>
              ))}
            </ul>
          </div>
          
          <div className="footer-contact">
            <h4>Contact Info</h4>
            <p><i className="fa-solid fa-location-dot"></i> 1250 Broadway, Suite 3600<br/>New York, NY 10001</p>
            <p><i className="fa-solid fa-envelope"></i> contact@kareeraxis.com</p>
            <p><i className="fa-solid fa-phone"></i> +1 (800) 123-4567</p>
          </div>
        </div>
        <div className="footer-bottom container">
          <p>&copy; 2026 Kareer Axis. All Rights Reserved.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </footer>

      <button id="scrollToTop" className={`scroll-to-top ${showScrollTop ? 'visible' : ''}`} onClick={scrollToTop}>
        <i className="fa-solid fa-arrow-up"></i>
      </button>
    </>
  );
}

export default App;
