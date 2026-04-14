import React, { useEffect } from 'react';

export default function Team() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const teamData = [
    { name: 'Sarah Johnson', role: 'Chief Executive Officer', desc: 'Over 20 years of enterprise consulting leadership in the Fortune 500 staffing landscape.', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600' },
    { name: 'Michael Chen', role: 'VP, Operations & Delivery', desc: 'Former CTO turned recruitment specialist, driving algorithmic execution on sourcing.', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600' },
    { name: 'Emily Davis', role: 'Head of Global Staffing', desc: 'Pioneer of the streamlined RPO methodology successfully integrating global offshore teams.', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600' },
    { name: 'David Miller', role: 'Director of Healthcare Search', desc: 'Medical administration expert handling our network of 500+ clinical placement professionals.', img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600' },
    { name: 'Lisa Torres', role: 'Director of IT Staff Augmentation', desc: 'Software engineering scale manager connecting start-ups to critical Series-B engineering hires.', img: 'https://images.unsplash.com/photo-1573497491765-dccce02cb705?auto=format&fit=crop&w=600' },
    { name: 'Robert Wilson', role: 'Head of Compliance & Payroll', desc: 'Tax regulations authority mitigating cross-border employment risk for APAC and EU zones.', img: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=600' },
  ];

  return (
    <div className="team-page fade-up">
      <section className="hero" style={{ minHeight: '35vh', display: 'flex', alignItems: 'center', backgroundImage: 'url(https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&auto=format&fit=crop)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="hero-overlay" style={{ background: 'linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.9))' }}></div>
        <div className="container hero-content" style={{ marginTop: '80px', textAlign: 'center', position: 'relative', zIndex: 10 }}>
          <div className="section-tag fade-up" style={{ color: 'var(--primary-color)', background: 'rgba(255,255,255,0.1)', padding: '5px 15px', borderRadius: '20px', display: 'inline-block', marginBottom: '15px' }}>Our Executives</div>
          <h1 className="fade-up" style={{ fontSize: '3.5rem', color: '#fff', marginBottom: '20px' }}>Meet The Strategists</h1>
          <p className="fade-up delay-100" style={{ maxWidth: '800px', margin: '0 auto', color: '#eee', fontSize: '1.2rem' }}>Behind every successful placement is a team of aggressive, ethical, deeply connected industry strategists.</p>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <div className="section-header text-center fade-up"><h2 className="section-title">Leadership <span>Board</span></h2></div>
          <div className="team-grid mt-40">
            {teamData.map((member, i) => (
              <div key={i} className={`team-card fade-up delay-${(i % 3) * 100}`} style={{ background: '#fff' }}>
                <img src={member.img} alt={member.name} />
                <div className="team-info">
                  <h3>{member.name}</h3>
                  <p style={{ color: 'var(--primary-color)', fontWeight: 'bold' }}>{member.role}</p>
                  <p style={{ fontSize: '0.9rem', color: '#666', marginTop: '10px' }}>{member.desc}</p>
                  <div className="team-socials" style={{ marginTop: '15px' }}>
                    <a href="#" aria-label="LinkedIn"><i className="fa-brands fa-linkedin"></i></a>
                    <a href="#" aria-label="Twitter"><i className="fa-brands fa-twitter"></i></a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
