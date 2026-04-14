import React, { useEffect } from 'react';

export default function ServiceDetails({ service }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [service]);

  if (!service) {
    return (
      <section className="section text-center" style={{ minHeight: '60vh', marginTop: '100px' }}>
        <div className="container">
          <h2>Service not found</h2>
          <a href="/#services" className="btn btn-primary mt-30">Back to Services</a>
        </div>
      </section>
    );
  }

  return (
    <div className="service-details-page">
      <section className="hero" style={{ minHeight: '40vh', display: 'flex', alignItems: 'center' }}>
        <div className="hero-overlay" style={{ background: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.8))' }}></div>
        <div className="container hero-content" style={{ marginTop: '80px', textAlign: 'center', position: 'relative', zIndex: 10 }}>
          <div className="section-tag fade-up" style={{ color: 'var(--primary-color)', background: 'rgba(255,255,255,0.1)', padding: '5px 15px', borderRadius: '20px', display: 'inline-block', marginBottom: '15px' }}>Service Details</div>
          <h1 className="fade-up" style={{ fontSize: '3rem', color: '#fff', marginBottom: '20px' }}>{service.title}</h1>
          <p className="fade-up delay-100" style={{ maxWidth: '600px', margin: '0 auto', color: '#eee' }}>{service.desc}</p>
        </div>
      </section>
      
      <section className="section bg-light">
        <div className="container service-details-grid" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 300px', gap: '40px' }}>
          <div className="service-details-content fade-up text-body">
            <img src={service.img} alt={service.title} style={{ width: '100%', borderRadius: '12px', marginBottom: '30px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', objectFit: 'cover', height: '400px' }} />
            <h2 style={{ marginBottom: '20px', color: 'var(--dark-color)' }}>Overview</h2>
            <p style={{ lineHeight: '1.8', color: '#555', marginBottom: '20px', fontSize: '1.05rem' }}>
              {service.overview}
            </p>
            <p style={{ lineHeight: '1.8', color: '#555', fontSize: '1.05rem' }}>
              {service.subOverview}
            </p>
            <h3 style={{ marginTop: '30px', marginBottom: '20px', color: 'var(--dark-color)' }}>Key Benefits</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {service.benefits && service.benefits.map((benefit, index) => (
                <li key={index} style={{ marginBottom: '15px', display: 'flex', alignItems: 'center' }}>
                  <i className="fa-solid fa-check text-primary" style={{ marginRight: '15px', fontSize: '1.2rem', color: 'var(--primary-color)' }}></i> 
                  <span style={{ color: '#444' }}>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="service-sidebar fade-up delay-100" style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            <div className="sidebar-widget" style={{ backgroundColor: 'white', padding: '30px', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid rgba(0,0,0,0.05)' }}>
              <h3 style={{ marginBottom: '20px', color: 'var(--dark-color)' }}>Need assistance?</h3>
              <p style={{ color: '#666', marginBottom: '25px', fontSize: '0.95rem', lineHeight: '1.6' }}>Contact our operations experts today and discover how our {service.title} can continuously elevate your business parameters.</p>
              <a href="#contact" className="btn btn-primary btn-block" style={{ display: 'block', textAlign: 'center', width: '100%' }}>Contact Us Now</a>
            </div>
            
            <div className="sidebar-widget" style={{ backgroundColor: 'var(--primary-color)', color: 'white', padding: '30px', borderRadius: '12px', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', right: '-20px', bottom: '-20px', opacity: '0.1', fontSize: '8rem' }}><i className="fa-solid fa-phone"></i></div>
              <h3 style={{ marginBottom: '15px', position: 'relative', zIndex: 1 }}>Call Us 24/7</h3>
              <p style={{ fontSize: '1.3rem', fontWeight: 'bold', position: 'relative', zIndex: 1 }}>+1 (800) 123-4567</p>
              <p style={{ marginTop: '10px', fontSize: '0.9rem', opacity: '0.8', position: 'relative', zIndex: 1 }}>support@kareeraxis.com</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
