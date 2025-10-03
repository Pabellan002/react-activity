import React, { useEffect } from 'react';

const Academics = () => {
  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = '/css/Academics.css';
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  return (
    <div className="academics-page">
      <section className="page-header">
        <div className="page-header-overlay">
          <h1>Academic Programs</h1>
          <p>Excellence in education through comprehensive curriculum</p>
        </div>
      </section>

      <section className="academics-section">
        <div className="container">
          <div className="intro-text">
            <h2>Our Academic Excellence</h2>
            <p>At Lapasan National High School, we offer a comprehensive curriculum designed to challenge and inspire students at every level. Our programs are carefully crafted to develop critical thinking, creativity, and a lifelong love of learning.</p>
          </div>

          <div className="programs-section">
            <h2>Our Programs</h2>
            <div className="programs-grid">
              <div className="program-card">
                <div className="program-icon">🎒</div>
                <h3>Elementary School</h3>
                <p className="grade-level">Grades K-5</p>
                <p>Building strong foundations in literacy, numeracy, and social skills through engaging, hands-on learning experiences.</p>
                <ul className="program-features">
                  <li>✓ Interactive learning environment</li>
                  <li>✓ Focus on core subjects</li>
                  <li>✓ Character development</li>
                  <li>✓ Creative arts integration</li>
                </ul>
              </div>

              <div className="program-card">
                <div className="program-icon">📚</div>
                <h3>Middle School</h3>
                <p className="grade-level">Grades 6-8</p>
                <p>Developing critical thinking and independence while exploring diverse subjects and discovering individual interests.</p>
                <ul className="program-features">
                  <li>✓ Advanced curriculum</li>
                  <li>✓ STEM focus</li>
                  <li>✓ Leadership opportunities</li>
                  <li>✓ Elective courses</li>
                </ul>
              </div>

              <div className="program-card">
                <div className="program-icon">🎓</div>
                <h3>High School</h3>
                <p className="grade-level">Grades 9-12</p>
                <p>Preparing students for college and career success through rigorous academics and personalized guidance.</p>
                <ul className="program-features">
                  <li>✓ AP and Honors courses</li>
                  <li>✓ College preparation</li>
                  <li>✓ Career counseling</li>
                  <li>✓ Dual enrollment options</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="subjects-section">
            <h2>Core Subjects</h2>
            <div className="subjects-grid">
              <div className="subject-card">
                <div className="subject-icon">📖</div>
                <h3>Language Arts</h3>
                <p>Developing strong reading, writing, and communication skills</p>
              </div>
              <div className="subject-card">
                <div className="subject-icon">🔢</div>
                <h3>Mathematics</h3>
                <p>Building problem-solving abilities and logical thinking</p>
              </div>
              <div className="subject-card">
                <div className="subject-icon">🔬</div>
                <h3>Science</h3>
                <p>Exploring the natural world through inquiry and experimentation</p>
              </div>
              <div className="subject-card">
                <div className="subject-icon">🌍</div>
                <h3>Social Studies</h3>
                <p>Understanding history, geography, and global citizenship</p>
              </div>
              <div className="subject-card">
                <div className="subject-icon">💻</div>
                <h3>Technology</h3>
                <p>Mastering digital literacy and computer science fundamentals</p>
              </div>
              <div className="subject-card">
                <div className="subject-icon">🎨</div>
                <h3>Arts</h3>
                <p>Fostering creativity through visual and performing arts</p>
              </div>
            </div>
          </div>

          <div className="special-programs">
            <h2>Special Programs</h2>
            <div className="special-grid">
              <div className="special-card">
                <h3>🏆 Gifted & Talented</h3>
                <p>Advanced curriculum for high-achieving students with enrichment opportunities and accelerated learning paths.</p>
              </div>
              <div className="special-card">
                <h3>🤝 Special Education</h3>
                <p>Individualized support and accommodations to ensure every student reaches their full potential.</p>
              </div>
              <div className="special-card">
                <h3>🌐 ESL Program</h3>
                <p>English language support for non-native speakers with dedicated instructors and resources.</p>
              </div>
              <div className="special-card">
                <h3>🎯 College Prep</h3>
                <p>Comprehensive guidance for college applications, SAT/ACT preparation, and scholarship opportunities.</p>
              </div>
            </div>
          </div>

          <div className="support-section">
            <h2>Academic Support Services</h2>
            <div className="support-grid">
              <div className="support-item">
                <div className="support-icon">👨‍🏫</div>
                <h4>Tutoring Services</h4>
                <p>Free after-school tutoring in all subjects</p>
              </div>
              <div className="support-item">
                <div className="support-icon">📚</div>
                <h4>Library Resources</h4>
                <p>Extensive collection and research assistance</p>
              </div>
              <div className="support-item">
                <div className="support-icon">💡</div>
                <h4>Study Skills</h4>
                <p>Workshops on effective learning strategies</p>
              </div>
              <div className="support-item">
                <div className="support-icon">🎯</div>
                <h4>Academic Counseling</h4>
                <p>Personalized guidance and course planning</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Academics;
