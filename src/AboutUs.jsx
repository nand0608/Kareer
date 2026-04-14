import React, { useEffect } from 'react';

export default function AboutUs() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="about-us-page fade-up">
      <section className="hero" style={{ minHeight: '40vh', display: 'flex', alignItems: 'center', backgroundImage: 'url(https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&auto=format&fit=crop)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="hero-overlay" style={{ background: 'linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.9))' }}></div>
        <div className="container hero-content" style={{ marginTop: '80px', textAlign: 'center', position: 'relative', zIndex: 10 }}>
          <div className="section-tag fade-up" style={{ color: 'var(--primary-color)', background: 'rgba(255,255,255,0.1)', padding: '5px 15px', borderRadius: '20px', display: 'inline-block', marginBottom: '15px' }}>About Kareer Axis</div>
          <h1 className="fade-up" style={{ fontSize: '3.5rem', color: '#fff', marginBottom: '20px' }}>Your Bridge to Professional Success</h1>
          <p className="fade-up delay-100" style={{ maxWidth: '700px', margin: '0 auto', color: '#eee', fontSize: '1.2rem' }}>We don't just fill positions. We build high-performing teams infrastructure to fuel your continuous enterprise growth.</p>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
          <div className="about-content fade-in-left">
            <h2 className="section-title">Who <span>We Are</span></h2>
            <p style={{ lineHeight: '1.8', color: '#555', marginBottom: '20px', fontSize: '1.05rem' }}>
              Kareer Axis is a premier, globally recognized recruitment and placement consultancy. For over a decade, we have been dedicated to bridging the critical gap between exceptional talent and forward-thinking organizations. We understand that human capital is the singular most important asset in determining an enterprise's trajectory.
            </p>
            <p style={{ lineHeight: '1.8', color: '#555', fontSize: '1.05rem' }}>
              We deploy an intricate methodology powered by a fusion of artificial intelligence screening, deep industry networks, and rigorous human evaluation to guarantee absolute fitment between candidate and corporate culture.
            </p>
            <div className="about-stats" style={{ display: 'flex', gap: '30px', marginTop: '30px' }}>
              <div><h3 style={{ color: 'var(--primary-color)', fontSize: '2.5rem' }}>98%</h3><p style={{ color: '#666', fontWeight: 'bold' }}>Retention Rate</p></div>
              <div><h3 style={{ color: 'var(--primary-color)', fontSize: '2.5rem' }}>15k+</h3><p style={{ color: '#666', fontWeight: 'bold' }}>Placements</p></div>
              <div><h3 style={{ color: 'var(--primary-color)', fontSize: '2.5rem' }}>500+</h3><p style={{ color: '#666', fontWeight: 'bold' }}>Enterprise Partners</p></div>
            </div>
          </div>
          <div className="about-image fade-in-right" style={{ position: 'relative' }}>
            <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800" alt="Corporate Team" style={{ width: '100%', borderRadius: '12px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container text-center">
          <div className="section-header fade-up">
            <h2 className="section-title">Our <span>Core Values</span></h2>
            <p className="section-desc">The principles that dictate every single operational decision we make.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px', marginTop: '40px' }}>
            {[
              { icon: 'fa-scale-balanced', title: 'Absolute Integrity', desc: 'We operate with unbreakable transparency and ethical sourcing.' },
              { icon: 'fa-bolt', title: 'Execution Speed', desc: 'We deliver superior talent pipelines faster than industry standards.' },
              { icon: 'fa-handshake-angle', title: 'Partnership Centric', desc: 'We align deeply with your long-term operational goals.' },
              { icon: 'fa-microchip', title: 'Data-Driven', desc: 'Our screening models are optimized continuously via hiring metrics.' }
            ].map((v, i) => (
              <div key={i} className={`fade-up delay-${(i % 4) * 100}`} style={{ padding: '40px 30px', background: '#fff', borderRadius: '12px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', border: '1px solid rgba(0,0,0,0.02)' }}>
                <i className={`fa-solid ${v.icon}`} style={{ fontSize: '3rem', color: 'var(--primary-color)', marginBottom: '20px' }}></i>
                <h3 style={{ marginBottom: '15px' }}>{v.title}</h3>
                <p style={{ color: '#666' }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
