import { Bell, MapPin, ArrowRight, CloudSun, ListTodo } from 'lucide-react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/db';
import './HomeScreen.css';

export function HomeScreen() {
  // Fetch from Dexie IndexedDB
  const fields = useLiveQuery(() => db.fields.toArray()) || [];

  return (
    <div className="home-screen">
      {/* Header */}
      <header className="home-header">
        <div className="location-badge">
          <MapPin size={16} />
          <span>Singaraja, Bali</span>
        </div>
        <button className="icon-btn">
          <Bell size={24} />
        </button>
      </header>

      {/* Weather Widget */}
      <section className="weather-section">
        <div className="weather-main">
          <CloudSun size={64} color="#FFC107" strokeWidth={1} fill="#FFC107" />
          <h1 className="weather-temp">24°</h1>
          <p className="weather-desc">Today is partly sunny day!</p>
        </div>
        <div className="weather-stats">
          <div className="stat-card">
            <span className="stat-val">77%</span>
            <span className="stat-label">Humidity</span>
          </div>
          <div className="stat-card">
            <span className="stat-val">&lt; 0.01 in</span>
            <span className="stat-label">Precipitation</span>
          </div>
          <div className="stat-card">
            <span className="stat-val">6 mph/s</span>
            <span className="stat-label">Wind Speed</span>
          </div>
        </div>
      </section>

      {/* AI Recommendation CTA */}
      <section className="ai-banner">
        <div className="ai-icon-bg">
          <SparkleIcon />
        </div>
        <div className="ai-text">
          Check our AI recommendation<br/>for your fields!
        </div>
        <ArrowRight size={20} color="white" />
      </section>

      {/* My Fields Section */}
      <section className="fields-section">
        <div className="section-header">
          <h2 className="section-title">My Fields</h2>
          <button className="btn-text">See All</button>
        </div>
        <div className="horizontal-scroll">
          {fields.map(field => (
            <div key={field.id} className="field-card">
              <div className="field-image-placeholder">
                <span className={`badge ${field.status === 'Good' ? 'badge-success' : 'badge-warning'}`}>
                  {field.status}
                </span>
              </div>
              <div className="field-info">
                <h3>{field.name}</h3>
                <p>{(field.areaSqMeters / 10000).toFixed(1)} Ha</p>
              </div>
            </div>
          ))}
          {fields.length === 0 && (
            <p className="weather-desc" style={{ padding: '1rem' }}>No fields mapped yet.</p>
          )}
        </div>
      </section>

      {/* Tasks Section */}
      <section className="tasks-section">
        <div className="section-header">
          <h2 className="section-title">Tasks To Do</h2>
          <button className="btn-text">See All</button>
        </div>
        <div className="task-list">
           <div className="task-card">
              <div className="task-icon"><ListTodo size={20} color="var(--color-brand-primary)" /></div>
              <div className="task-info">
                 <h4 className="task-title">Watering Tomatoes</h4>
                 <p className="task-time">Today, 12:00</p>
              </div>
           </div>
        </div>
      </section>
      
      {/* Spacer for bottom nav */}
      <div style={{ height: '100px' }}></div>
    </div>
  );
}

function SparkleIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9L12 2Z" fill="white"/>
    </svg>
  );
}
