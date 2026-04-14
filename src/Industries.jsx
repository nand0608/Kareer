import React, { useEffect } from 'react';

export default function Industries() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const industryData = [
    { title: 'Information Technology', icon: 'fa-laptop-code', desc: 'Software engineering, Cloud architecture, Data science, AI/ML scaling.', img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop' },
    { title: 'Financial Services', icon: 'fa-chart-pie', desc: 'Fintech, quantitative analysis, risk management, block chain.', img: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&auto=format&fit=crop' },
    { title: 'Healthcare', icon: 'fa-heart-pulse', desc: 'Medical administration, clinical research, health-tech infrastructure.', img: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=600&auto=format&fit=crop' },
    { title: 'Marketing', icon: 'fa-bullhorn', desc: 'Growth marketers, digital strategists, executive directors.', img: 'https://images.unsplash.com/photo-1557426272-fc759fdf7a8d?w=600&auto=format&fit=crop' },
    { title: 'Engineering', icon: 'fa-gear', desc: 'Mechanical, aerospace, civil infrastructure, supply chain operations.', img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&auto=format&fit=crop' },
    { title: 'Executive Search', icon: 'fa-user-tie', desc: 'C-suite placements, VP-level organizational design mapping.', img: 'https://images.unsplash.com/photo-1573497620053-ea5300f94f21?w=600&auto=format&fit=crop' },
  ];

  return (
    <div className="industries-page fade-up">
      <section className="hero" style={{ minHeight: '35vh', display: 'flex', alignItems: 'center', backgroundImage: 'url(https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600&auto=format&fit=crop)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="hero-overlay" style={{ background: 'linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.9))' }}></div>
        <div className="container hero-content" style={{ marginTop: '80px', textAlign: 'center', position: 'relative', zIndex: 10 }}>
          <div className="section-tag fade-up" style={{ color: 'var(--primary-color)', background: 'rgba(255,255,255,0.1)', padding: '5px 15px', borderRadius: '20px', display: 'inline-block', marginBottom: '15px' }}>Industry Expertise</div>
          <h1 className="fade-up" style={{ fontSize: '3.5rem', color: '#fff', marginBottom: '20px' }}>Depth Where It Matters</h1>
          <p className="fade-up delay-100" style={{ maxWidth: '800px', margin: '0 auto', color: '#eee', fontSize: '1.2rem' }}>We deploy specialized recruiters who speak the language of your vertical. Generalists fail complex hiring. Specialists execute flawlessly.</p>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <div className="section-header text-center fade-up"><h2 className="section-title">Industries <span>We Serve</span></h2></div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '40px', marginTop: '50px' }}>
            {industryData.map((ind, i) => (
              <div key={i} className={`fade-up delay-${(i % 3) * 100}`} style={{ background: '#fff', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.08)', transition: 'transform 0.3s' }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-10px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                <div style={{ height: '220px', overflow: 'hidden' }}>
                  <img src={ind.img} alt={ind.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ padding: '30px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '15px' }}>
                    <i className={`fa-solid ${ind.icon}`} style={{ fontSize: '2rem', color: 'var(--primary-color)' }}></i>
                    <h3 style={{ margin: 0 }}>{ind.title}</h3>
                  </div>
                  <p style={{ color: '#666', lineHeight: '1.6' }}>{ind.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section" style={{ background: 'var(--primary-color)', color: '#fff', padding: '60px 0' }}>
        <div className="container text-center">
          <h2 style={{ fontSize: '2.5rem', marginBottom: '20px' }}>Don't see your specific niche?</h2>
          <p style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto 30px auto', opacity: '0.9' }}>Our expansive network likely covers your exact needs. Speak to an executive account manager today to discover our custom pipeline delivery.</p>
          <a href="#contact" className="btn btn-outline btn-lg" style={{ background: '#fff', color: 'var(--primary-color)', borderColor: '#fff' }}>Consult With Us Now</a>
        </div>
      </section>
    </div>
  );
}
