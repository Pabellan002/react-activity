import React, { useEffect } from 'react';

const About = () => {
  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = '/css/About.css';
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  return (
    <div className="about-page">
      <section className="page-header">
        <div className="page-header-overlay">
          <h1>About Lapasan National High School</h1>
          <p>Learn about our history, mission, and values</p>
        </div>
      </section>

      <section className="about-section">
        <div className="container">
          <div className="about-intro">
            <h2>Our Story</h2>
            <p>Founded in 1999, Lapasan National High School has been at the forefront of educational innovation for over 25 years. What started as a small institution with just 100 students has grown into a thriving educational community serving over 2,500 students from diverse backgrounds.</p>
            <p>Our journey has been marked by continuous growth, innovation, and an unwavering commitment to academic excellence. We have consistently adapted to the changing educational landscape while maintaining our core values and dedication to student success.</p>
          </div>

          <div className="mission-vision">
            <div className="mv-card">
              <div className="mv-icon">🎯</div>
              <h3>Our Mission</h3>
              <p>To provide a comprehensive, student-centered education that fosters academic excellence, critical thinking, creativity, and strong moral values. We strive to prepare our students to become responsible global citizens who can make positive contributions to society.</p>
            </div>
            <div className="mv-card">
              <div className="mv-icon">🌟</div>
              <h3>Our Vision</h3>
              <p>To be recognized as a leading educational institution that sets the standard for academic excellence, innovation, and holistic development. We envision a future where every student reaches their full potential and becomes a lifelong learner.</p>
            </div>
          </div>

          <div className="values-section">
            <h2>Our Core Values</h2>
            <div className="values-grid">
              <div className="value-item">
                <div className="value-icon">⭐</div>
                <h4>Excellence</h4>
                <p>We pursue the highest standards in everything we do</p>
              </div>
              <div className="value-item">
                <div className="value-icon">🤝</div>
                <h4>Integrity</h4>
                <p>We act with honesty, transparency, and ethical principles</p>
              </div>
              <div className="value-item">
                <div className="value-icon">💡</div>
                <h4>Innovation</h4>
                <p>We embrace creativity and forward-thinking approaches</p>
              </div>
              <div className="value-item">
                <div className="value-icon">❤️</div>
                <h4>Respect</h4>
                <p>We value diversity and treat everyone with dignity</p>
              </div>
              <div className="value-item">
                <div className="value-icon">🤲</div>
                <h4>Collaboration</h4>
                <p>We work together to achieve common goals</p>
              </div>
              <div className="value-item">
                <div className="value-icon">🎓</div>
                <h4>Responsibility</h4>
                <p>We take ownership of our actions and their impact</p>
              </div>
            </div>
          </div>

          <div className="leadership-section">
            <h2>Our Leadership Team</h2>
            <div className="leadership-grid">
              <div className="leader-card">
                <div className="leader-image">
                  <img src="/assets/20130926_092836.jpg" alt="Principal" />
                </div>
                <h3>Dr. Sarah Johnson</h3>
                <p className="position">Principal</p>
                <p>With over 20 years of experience in education, Dr. Johnson leads our school with passion and dedication to student success.</p>
              </div>
              <div className="leader-card">
                <div className="leader-image">
                  <img src="/assets/OIP.webp" alt="Vice Principal" />
                </div>
                <h3>Mr. Michael Chen</h3>
                <p className="position">Vice Principal</p>
                <p>Mr. Chen oversees academic programs and ensures excellence in curriculum delivery and student achievement.</p>
              </div>
              <div className="leader-card">
                <div className="leader-image">
                  <img src="/assets/20130926_092836.jpg" alt="Academic Director" />
                </div>
                <h3>Ms. Emily Rodriguez</h3>
                <p className="position">Academic Director</p>
                <p>Ms. Rodriguez brings innovative teaching methodologies and curriculum development expertise to our institution.</p>
              </div>
            </div>
          </div>

          <div className="achievements-section">
            <h2>Our Achievements</h2>
            <div className="achievements-list">
              <div className="achievement-item">
                <span className="achievement-icon">🏆</span>
                <div>
                  <h4>National Excellence Award 2023</h4>
                  <p>Recognized for outstanding academic performance and innovation in education</p>
                </div>
              </div>
              <div className="achievement-item">
                <span className="achievement-icon">⭐</span>
                <div>
                  <h4>Top 10 Schools in the Region</h4>
                  <p>Consistently ranked among the best educational institutions for 5 consecutive years</p>
                </div>
              </div>
              <div className="achievement-item">
                <span className="achievement-icon">🎓</span>
                <div>
                  <h4>98% College Acceptance Rate</h4>
                  <p>Our graduates are accepted into top universities worldwide</p>
                </div>
              </div>
              <div className="achievement-item">
                <span className="achievement-icon">🌟</span>
                <div>
                  <h4>Green School Certification</h4>
                  <p>Committed to environmental sustainability and eco-friendly practices</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
