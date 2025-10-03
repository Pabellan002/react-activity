import React, { useEffect } from 'react';

const Activities = () => {
  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = '/css/Activities.css';
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  return (
    <div className="activities-page">
      <section className="page-header">
        <div className="page-header-overlay">
          <h1>Student Activities</h1>
          <p>Discover, explore, and grow beyond the classroom</p>
        </div>
      </section>

      <section className="activities-section">
        <div className="container">
          <div className="intro-text">
            <h2>Beyond Academics</h2>
            <p>At Lapasan National High School, we believe in developing well-rounded students. Our extensive extracurricular programs provide opportunities for students to explore their interests, develop new skills, and build lasting friendships.</p>
          </div>

          <div className="category-section">
            <h2>���‍♂️ Sports & Athletics</h2>
            <div className="activities-grid">
              <div className="activity-card">
                <div className="activity-icon">⚽</div>
                <h3>Soccer</h3>
                <p>Competitive teams for all skill levels with professional coaching and regular tournaments</p>
                <span className="activity-badge">All Grades</span>
              </div>
              <div className="activity-card">
                <div className="activity-icon">🏀</div>
                <h3>Basketball</h3>
                <p>Indoor and outdoor courts with league competitions and skill development programs</p>
                <span className="activity-badge">Grades 6-12</span>
              </div>
              <div className="activity-card">
                <div className="activity-icon">🏊‍♂️</div>
                <h3>Swimming</h3>
                <p>Olympic-size pool with certified instructors and competitive swim team</p>
                <span className="activity-badge">All Grades</span>
              </div>
              <div className="activity-card">
                <div className="activity-icon">🎾</div>
                <h3>Tennis</h3>
                <p>Professional courts and coaching for beginners to advanced players</p>
                <span className="activity-badge">Grades 4-12</span>
              </div>
              <div className="activity-card">
                <div className="activity-icon">🏐</div>
                <h3>Volleyball</h3>
                <p>Indoor and beach volleyball with competitive teams and training</p>
                <span className="activity-badge">Grades 7-12</span>
              </div>
              <div className="activity-card">
                <div className="activity-icon">🥋</div>
                <h3>Martial Arts</h3>
                <p>Karate and Taekwondo classes focusing on discipline and self-defense</p>
                <span className="activity-badge">All Grades</span>
              </div>
            </div>
          </div>

          <div className="category-section">
            <h2>🎨 Arts & Culture</h2>
            <div className="activities-grid">
              <div className="activity-card">
                <div className="activity-icon">🎭</div>
                <h3>Drama Club</h3>
                <p>Theater productions, acting workshops, and performance opportunities</p>
                <span className="activity-badge">Grades 5-12</span>
              </div>
              <div className="activity-card">
                <div className="activity-icon">🎵</div>
                <h3>Music Band</h3>
                <p>Orchestra, choir, and instrumental ensembles with regular concerts</p>
                <span className="activity-badge">All Grades</span>
              </div>
              <div className="activity-card">
                <div className="activity-icon">🖌️</div>
                <h3>Art Studio</h3>
                <p>Painting, sculpture, and digital art with exhibitions and competitions</p>
                <span className="activity-badge">All Grades</span>
              </div>
              <div className="activity-card">
                <div className="activity-icon">💃</div>
                <h3>Dance</h3>
                <p>Ballet, contemporary, and hip-hop classes with annual recitals</p>
                <span className="activity-badge">All Grades</span>
              </div>
              <div className="activity-card">
                <div className="activity-icon">📸</div>
                <h3>Photography</h3>
                <p>Digital and film photography with darkroom access and exhibitions</p>
                <span className="activity-badge">Grades 7-12</span>
              </div>
              <div className="activity-card">
                <div className="activity-icon">✍️</div>
                <h3>Creative Writing</h3>
                <p>Poetry, fiction, and journalism with published school magazine</p>
                <span className="activity-badge">Grades 6-12</span>
              </div>
            </div>
          </div>

          <div className="category-section">
            <h2>🧠 Academic Clubs</h2>
            <div className="activities-grid">
              <div className="activity-card">
                <div className="activity-icon">🤖</div>
                <h3>Robotics Club</h3>
                <p>Build and program robots for competitions and STEM challenges</p>
                <span className="activity-badge">Grades 6-12</span>
              </div>
              <div className="activity-card">
                <div className="activity-icon">🔬</div>
                <h3>Science Club</h3>
                <p>Experiments, research projects, and science fair participation</p>
                <span className="activity-badge">All Grades</span>
              </div>
              <div className="activity-card">
                <div className="activity-icon">💻</div>
                <h3>Coding Club</h3>
                <p>Learn programming languages and develop apps and games</p>
                <span className="activity-badge">Grades 5-12</span>
              </div>
              <div className="activity-card">
                <div className="activity-icon">🗣️</div>
                <h3>Debate Team</h3>
                <p>Develop public speaking and argumentation skills through competitions</p>
                <span className="activity-badge">Grades 7-12</span>
              </div>
              <div className="activity-card">
                <div className="activity-icon">♟️</div>
                <h3>Chess Club</h3>
                <p>Strategic thinking and tournament play for all skill levels</p>
                <span className="activity-badge">All Grades</span>
              </div>
              <div className="activity-card">
                <div className="activity-icon">🌍</div>
                <h3>Model UN</h3>
                <p>Simulate United Nations conferences and develop diplomacy skills</p>
                <span className="activity-badge">Grades 9-12</span>
              </div>
            </div>
          </div>

          <div className="category-section">
            <h2>🤝 Community & Leadership</h2>
            <div className="activities-grid">
              <div className="activity-card">
                <div className="activity-icon">🌱</div>
                <h3>Environmental Club</h3>
                <p>Sustainability projects and environmental awareness campaigns</p>
                <span className="activity-badge">All Grades</span>
              </div>
              <div className="activity-card">
                <div className="activity-icon">👥</div>
                <h3>Student Council</h3>
                <p>Leadership opportunities and school governance participation</p>
                <span className="activity-badge">Grades 6-12</span>
              </div>
              <div className="activity-card">
                <div className="activity-icon">❤️</div>
                <h3>Volunteer Corps</h3>
                <p>Community service projects and charitable initiatives</p>
                <span className="activity-badge">Grades 7-12</span>
              </div>
              <div className="activity-card">
                <div className="activity-icon">📰</div>
                <h3>School Newspaper</h3>
                <p>Journalism, editing, and publishing the school's monthly paper</p>
                <span className="activity-badge">Grades 8-12</span>
              </div>
            </div>
          </div>

          <div className="schedule-info">
            <h2>Activity Schedule</h2>
            <div className="schedule-grid">
              <div className="schedule-card">
                <h3>📅 When</h3>
                <p>Most activities meet after school from 3:30 PM to 5:00 PM, Monday through Friday</p>
              </div>
              <div className="schedule-card">
                <h3>📝 Registration</h3>
                <p>Sign up at the beginning of each semester through the student portal</p>
              </div>
              <div className="schedule-card">
                <h3>💰 Cost</h3>
                <p>Most activities are free; some may have minimal fees for materials or competitions</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Activities;
