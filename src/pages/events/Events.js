import React, { useEffect } from 'react';

const Events = () => {
  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = '/css/Events.css';
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  return (
    <div className="events-page">
      <section className="page-header">
        <div className="page-header-overlay">
          <h1>School Events</h1>
          <p>Stay updated with our exciting school calendar</p>
        </div>
      </section>

      <section className="events-section">
        <div className="container">
          <div className="intro-text">
            <h2>Upcoming Events</h2>
            <p>Join us for exciting events throughout the year that bring our school community together and create lasting memories.</p>
          </div>

          <div className="events-timeline">
            <div className="event-item">
              <div className="event-date">
                <span className="month">MAR</span>
                <span className="day">15</span>
              </div>
              <div className="event-content">
                <h3>Annual Sports Day 2024</h3>
                <p className="event-time">⏰ 9:00 AM - 4:00 PM | 📍 School Stadium</p>
                <p>Join us for our biggest sporting event of the year! Students will compete in various track and field events, team sports, and fun activities. Parents and families are welcome to attend and cheer for their favorite teams.</p>
                <div className="event-tags">
                  <span className="tag">Sports</span>
                  <span className="tag">All Grades</span>
                  <span className="tag">Family Event</span>
                </div>
              </div>
            </div>

            <div className="event-item">
              <div className="event-date">
                <span className="month">MAR</span>
                <span className="day">20</span>
              </div>
              <div className="event-content">
                <h3>Science Fair 2024</h3>
                <p className="event-time">⏰ 10:00 AM - 3:00 PM | 📍 Main Hall</p>
                <p>Students showcase their innovative science projects and experiments. Judges from local universities will evaluate projects, and awards will be given in various categories. Open to public viewing from 1:00 PM.</p>
                <div className="event-tags">
                  <span className="tag">Academic</span>
                  <span className="tag">STEM</span>
                  <span className="tag">Competition</span>
                </div>
              </div>
            </div>

            <div className="event-item">
              <div className="event-date">
                <span className="month">MAR</span>
                <span className="day">25</span>
              </div>
              <div className="event-content">
                <h3>Parent-Teacher Conference</h3>
                <p className="event-time">⏰ 2:00 PM - 7:00 PM | 📍 Classrooms</p>
                <p>Meet with your child's teachers to discuss academic progress, behavior, and goals. Please schedule appointments through the parent portal. Individual sessions are 15 minutes each.</p>
                <div className="event-tags">
                  <span className="tag">Parents</span>
                  <span className="tag">Academic</span>
                  <span className="tag">Required</span>
                </div>
              </div>
            </div>

            <div className="event-item">
              <div className="event-date">
                <span className="month">APR</span>
                <span className="day">05</span>
              </div>
              <div className="event-content">
                <h3>Cultural Festival</h3>
                <p className="event-time">⏰ 5:00 PM - 9:00 PM | 📍 School Grounds</p>
                <p>Celebrate diversity through music, dance, art, and food from around the world. Students will perform traditional dances, display cultural artifacts, and serve international cuisine. A wonderful evening for the entire family!</p>
                <div className="event-tags">
                  <span className="tag">Cultural</span>
                  <span className="tag">Performance</span>
                  <span className="tag">Family Event</span>
                </div>
              </div>
            </div>

            <div className="event-item">
              <div className="event-date">
                <span className="month">APR</span>
                <span className="day">12</span>
              </div>
              <div className="event-content">
                <h3>Spring Musical: "The Sound of Music"</h3>
                <p className="event-time">⏰ 7:00 PM | 📍 School Auditorium</p>
                <p>Our drama club presents the beloved classic musical. Tickets are $10 for adults and $5 for students. Shows run April 12-14. Reserve your seats early as they sell out quickly!</p>
                <div className="event-tags">
                  <span className="tag">Arts</span>
                  <span className="tag">Performance</span>
                  <span className="tag">Ticketed</span>
                </div>
              </div>
            </div>

            <div className="event-item">
              <div className="event-date">
                <span className="month">APR</span>
                <span className="day">22</span>
              </div>
              <div className="event-content">
                <h3>Earth Day Celebration</h3>
                <p className="event-time">⏰ All Day | 📍 Various Locations</p>
                <p>Join our environmental club for tree planting, recycling drives, and sustainability workshops. Learn about climate change and what we can do to protect our planet. Special guest speakers from environmental organizations.</p>
                <div className="event-tags">
                  <span className="tag">Environmental</span>
                  <span className="tag">Community Service</span>
                  <span className="tag">All Grades</span>
                </div>
              </div>
            </div>

            <div className="event-item">
              <div className="event-date">
                <span className="month">MAY</span>
                <span className="day">10</span>
              </div>
              <div className="event-content">
                <h3>College Fair</h3>
                <p className="event-time">⏰ 1:00 PM - 5:00 PM | 📍 Gymnasium</p>
                <p>Representatives from over 50 colleges and universities will be on campus. High school students can learn about admission requirements, programs, scholarships, and campus life. Bring your questions and resumes!</p>
                <div className="event-tags">
                  <span className="tag">College Prep</span>
                  <span className="tag">Grades 9-12</span>
                  <span className="tag">Career</span>
                </div>
              </div>
            </div>

            <div className="event-item">
              <div className="event-date">
                <span className="month">MAY</span>
                <span className="day">25</span>
              </div>
              <div className="event-content">
                <h3>End of Year Celebration</h3>
                <p className="event-time">⏰ 3:00 PM - 6:00 PM | 📍 School Campus</p>
                <p>Celebrate another successful school year with games, food trucks, music, and fun activities. Awards ceremony at 4:00 PM to recognize student achievements. All students and families welcome!</p>
                <div className="event-tags">
                  <span className="tag">Celebration</span>
                  <span className="tag">All Grades</span>
                  <span className="tag">Family Event</span>
                </div>
              </div>
            </div>
          </div>

          <div className="event-categories">
            <h2>Event Categories</h2>
            <div className="categories-grid">
              <div className="category-card">
                <div className="category-icon">🏆</div>
                <h3>Sports Events</h3>
                <p>Competitions, tournaments, and athletic celebrations</p>
              </div>
              <div className="category-card">
                <div className="category-icon">🎭</div>
                <h3>Arts & Culture</h3>
                <p>Performances, exhibitions, and cultural celebrations</p>
              </div>
              <div className="category-card">
                <div className="category-icon">📚</div>
                <h3>Academic Events</h3>
                <p>Fairs, competitions, and educational programs</p>
              </div>
              <div className="category-card">
                <div className="category-icon">👨‍👩‍👧‍👦</div>
                <h3>Family Events</h3>
                <p>Community gatherings and parent involvement activities</p>
              </div>
            </div>
          </div>

          <div className="calendar-info">
            <h2>Stay Connected</h2>
            <div className="info-grid">
              <div className="info-card">
                <h3>📅 Full Calendar</h3>
                <p>Download our complete academic calendar from the parent portal</p>
              </div>
              <div className="info-card">
                <h3>🔔 Notifications</h3>
                <p>Enable push notifications to receive event reminders and updates</p>
              </div>
              <div className="info-card">
                <h3>📧 Newsletter</h3>
                <p>Subscribe to our weekly newsletter for event highlights and news</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Events;
