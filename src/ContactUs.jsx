import React, { useEffect } from 'react';

export default function ContactUs() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="contact-us-page fade-up">
      <section className="hero" style={{ minHeight: '35vh', display: 'flex', alignItems: 'center', backgroundImage: 'url(https://images.unsplash.com/photo-1596524430615-b46475ddff6e?w=1600&auto=format&fit=crop)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="hero-overlay" style={{ background: 'linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.9))' }}></div>
        <div className="container hero-content" style={{ marginTop: '80px', textAlign: 'center', position: 'relative', zIndex: 10 }}>
          <div className="section-tag fade-up" style={{ color: 'var(--primary-color)', background: 'rgba(255,255,255,0.1)', padding: '5px 15px', borderRadius: '20px', display: 'inline-block', marginBottom: '15px' }}>Contact Kareer Axis</div>
          <h1 className="fade-up" style={{ fontSize: '3.5rem', color: '#fff', marginBottom: '20px' }}>Let's Transform Your Operations</h1>
          <p className="fade-up delay-100" style={{ maxWidth: '800px', margin: '0 auto', color: '#eee', fontSize: '1.2rem' }}>Speak directly to our enterprise placement strategists. We listen to your friction points, then deploy execution solutions. No generic answers.</p>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 2fr', gap: '60px' }}>
          
          <div className="contact-info-panel fade-in-left" style={{ background: '#fff', padding: '40px', borderRadius: '12px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
            <h2 className="section-title text-left" style={{ marginBottom: '30px', fontSize: '2rem' }}>Global <span>Offices</span></h2>
            
            <div style={{ marginBottom: '40px' }}>
              <h4 style={{ color: 'var(--primary-color)', marginBottom: '10px', fontSize: '1.2rem' }}><i className="fa-solid fa-map-pin"></i> North America Head Quarters</h4>
              <p style={{ color: '#666', lineHeight: '1.6' }}>314, Sharan Circle Business Hub,<br/>Zundal, Ahmedabad, Gujarat 382424</p>
              <p style={{ marginTop: '10px', fontWeight: 'bold' }}>+91 9016794855</p>
              <p style={{ marginTop: '5px', color: 'var(--primary-color)' }}>na-operations@kareeraxis.com</p>
            </div>

            <div style={{ marginBottom: '40px' }}>
              <h4 style={{ color: 'var(--primary-color)', marginBottom: '10px', fontSize: '1.2rem' }}><i className="fa-solid fa-map-pin"></i> European Operations</h4>
              <p style={{ color: '#666', lineHeight: '1.6' }}>Level 39, One Canada Square<br/>Canary Wharf, London E14 5AB, UK</p>
              <p style={{ marginTop: '10px', fontWeight: 'bold' }}>+44 20 7123 4567</p>
              <p style={{ marginTop: '5px', color: 'var(--primary-color)' }}>eu-hiring@kareeraxis.com</p>
            </div>

            <div>
              <h4 style={{ color: 'var(--primary-color)', marginBottom: '10px', fontSize: '1.2rem' }}><i className="fa-solid fa-map-pin"></i> APAC Hub</h4>
              <p style={{ color: '#666', lineHeight: '1.6' }}>Marina Bay Financial Centre<br/>Tower 1, Level 11, Singapore 018981</p>
              <p style={{ marginTop: '10px', fontWeight: 'bold' }}>+65 6123 4567</p>
              <p style={{ marginTop: '5px', color: 'var(--primary-color)' }}>apac-staffing@kareeraxis.com</p>
            </div>

          </div>

          <div className="contact-form-panel fade-in-right" style={{ background: '#fff', padding: '50px', borderRadius: '12px', boxShadow: '0 20px 50px rgba(0,0,0,0.08)', position: 'relative' }}>
            <h2 style={{ fontSize: '2.4rem', marginBottom: '20px', color: 'var(--dark-color)' }}>Submit Inquiry</h2>
            <p style={{ color: '#666', marginBottom: '40px', fontSize: '1.1rem' }}>Please fill out all the details. An expert domain consultant will proactively reach out within 24 hours.</p>
            
            <form className="contact-form" onSubmit={(e) => { e.preventDefault(); alert('We have received your priority inquiry. An executive will contact you shortly.'); }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                <input type="text" placeholder="First Name *" style={{ padding: '15px 20px', borderRadius: '8px', border: '1px solid #ddd', width: '100%' }} required />
                <input type="text" placeholder="Last Name *" style={{ padding: '15px 20px', borderRadius: '8px', border: '1px solid #ddd', width: '100%' }} required />
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                <input type="email" placeholder="Corporate Email *" style={{ padding: '15px 20px', borderRadius: '8px', border: '1px solid #ddd', width: '100%' }} required />
                <input type="tel" placeholder="Phone Number" style={{ padding: '15px 20px', borderRadius: '8px', border: '1px solid #ddd', width: '100%' }} />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <select style={{ padding: '15px 20px', borderRadius: '8px', border: '1px solid #ddd', width: '100%', color: '#666' }} required>
                  <option value="">Select Primary Interest *</option>
                  <option value="rpo">Recruitment Process Outsourcing (RPO)</option>
                  <option value="staffing">Staff Augmentation & Contracting</option>
                  <option value="executive">Executive Board Search</option>
                  <option value="hr">HR Compliance & Payroll Options</option>
                  <option value="other">Other Consulting Services</option>
                </select>
              </div>

              <div style={{ marginBottom: '30px' }}>
                <textarea rows="6" placeholder="Describe your operational hiring challenges or objectives... *" style={{ padding: '15px 20px', borderRadius: '8px', border: '1px solid #ddd', width: '100%' }} required></textarea>
              </div>

              <button type="submit" className="btn btn-primary" style={{ padding: '18px 40px', fontSize: '1.2rem', borderRadius: '8px', cursor: 'pointer', border: 'none', background: 'var(--primary-color)', color: '#fff', fontWeight: 'bold' }}>Schedule Strategic Review <i className="fa-solid fa-arrow-right" style={{ marginLeft: '10px' }}></i></button>
            </form>
          </div>
          
        </div>
      </section>
    </div>
  );
}
