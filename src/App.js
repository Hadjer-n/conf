import React, { useState, useEffect } from 'react';
import { Calendar, Users, Award, BookOpen, MapPin, Clock, Play, ChevronRight, Sparkles, Menu, X, Coffee, Mic, Trophy, Download, Star, Target, Zap, Globe, Mail, Phone, Navigation } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './App.css';
import logo from './assets/nexus-logoh.png';
import sc from './assets/dr_sc.jpg'

// Fix for default markers in Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

function App() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDay, setActiveDay] = useState(1);
  const [mapLoaded, setMapLoaded] = useState(false);

  // Algiers coordinates
  const algiersLocation = {
    lat: 36.7538,
    lng: 3.0588,
    name: "Research Center - Algiers",
    address: "Cité du 20 Août 1956, Algiers, Algeria",
    contact: "+213 21 23 45 67",
    email: "nexus2026@research.dz"
  };

  useEffect(() => {
    const targetDate = new Date('2026-12-15T09:00:00');
    
    const timer = setInterval(() => {
      const now = new Date();
      const difference = targetDate - now;
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      }
    }, 1000);

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    
    // Load map after component mounts
    setTimeout(() => {
      setMapLoaded(true);
    }, 500);
    
    return () => {
      clearInterval(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
    setMobileMenuOpen(false);
  };

  const speakers = [
    {
      name: "Dr M.Benaoumeur Senouci",
      title: "Keynote Speaker",
      topic: " AI Research",
      image: sc,
      affiliation: "Associate Professor SDU Mechatronics (CIM)"
    },
    {
     name: "Dr M.Benaoumeur Senouci",
      title: "Keynote Speaker",
      topic: " AI Research",
      image: sc,
      affiliation: "Associate Professor SDU Mechatronics (CIM)"
    },
    {
      name: "Dr M.Benaoumeur Senouci",
      title: "Keynote Speaker",
      topic: " AI Research",
      image: sc,
      affiliation: "Associate Professor SDU Mechatronics (CIM)"
    },
    {
      name: "Dr M.Benaoumeur Senouci",
      title: "Keynote Speaker",
      topic: " AI Research",
      image: sc,
      affiliation: "Associate Professor SDU Mechatronics (CIM)"
    }
  ];

  const scheduleDays = [
    {
      day: 1,
      date: "Monday, December 15",
      tagline: "Innovation & Discovery",
      color: "#3fb0ac",
      gradient: "linear-gradient(135deg, #3fb0ac, #2d5f7f)",
      schedule: [
        { 
          time: "09:00", 
          title: "Registration", 
          speaker: "Conference Committee",
          type: "registration", 
          icon: Coffee, 
          color: "#95afc0",
          highlight: false,
          location: "Main Hall"
        },
        { 
          time: "09:30", 
          title: "Opening Ceremony", 
          speaker: "Conference Chair",
          type: "ceremony", 
          icon: Trophy, 
          color: "#f7b731",
          highlight: true,
          tag: "Main",
          location: "Grand Auditorium"
        },
        { 
          time: "10:00", 
          title: "AI Research Keynote", 
          speaker: "Prof. Dr. Sarah Chen",
          type: "keynote", 
          icon: Award, 
          color: "#ff6b6b",
          highlight: true,
          location: "Grand Auditorium"
        },
        { 
          time: "11:00", 
          title: "Coffee Break", 
          speaker: "",
          type: "break", 
          icon: Coffee, 
          color: "#95afc0",
          highlight: false,
          location: "Lounge Area"
        },
        { 
          time: "11:30", 
          title: "AI & ML Sessions", 
          speaker: "Multiple Speakers",
          type: "session", 
          icon: Zap, 
          color: "#3fb0ac",
          highlight: false,
          location: "Room A & B"
        },
        { 
          time: "13:00", 
          title: "Lunch", 
          speaker: "",
          type: "break", 
          icon: Coffee, 
          color: "#95afc0",
          highlight: false,
          location: "Restaurant"
        },
        { 
          time: "14:00", 
          title: "Research Workshop", 
          speaker: "Dr. Michael Roberts",
          type: "workshop", 
          icon: Users, 
          color: "#a29bfe",
          highlight: true,
          location: "Workshop Room 1"
        },
        { 
          time: "15:30", 
          title: "Panel Discussion", 
          speaker: "Editors",
          type: "panel", 
          icon: Mic, 
          color: "#f78fb3",
          highlight: true,
          location: "Grand Auditorium"
        },
        { 
          time: "17:00", 
          title: "Networking", 
          speaker: "All Participants",
          type: "social", 
          icon: Star, 
          color: "#a29bfe",
          highlight: false,
          location: "Main Hall"
        }
      ]
    },
    {
      day: 2,
      date: "Tuesday, December 16",
      tagline: "Awards & Collaboration",
      color: "#2d5f7f",
      gradient: "linear-gradient(135deg, #2d5f7f, #3fb0ac)",
      schedule: [
        { 
          time: "09:00", 
          title: "Academia Innovation", 
          speaker: "Prof. Dr. James Wilson",
          type: "keynote", 
          icon: Award, 
          color: "#ff6b6b",
          highlight: true,
          location: "Grand Auditorium"
        },
        { 
          time: "10:30", 
          title: "Parallel Sessions", 
          speaker: "Expert Panel",
          type: "session", 
          icon: Target, 
          color: "#4ecdc4",
          highlight: false,
          location: "All Conference Rooms"
        },
        { 
          time: "12:00", 
          title: "Lunch", 
          speaker: "",
          type: "break", 
          icon: Coffee, 
          color: "#95afc0",
          highlight: false,
          location: "Restaurant"
        },
        { 
          time: "13:30", 
          title: "Grant Writing", 
          speaker: "Dr. Emma Thompson",
          type: "workshop", 
          icon: Users, 
          color: "#a29bfe",
          highlight: true,
          location: "Workshop Room 2"
        },
        { 
          time: "15:00", 
          title: "Awards Ceremony", 
          speaker: "Award Committee",
          type: "ceremony", 
          icon: Trophy, 
          color: "#f7b731",
          highlight: true,
          tag: "Awards",
          location: "Grand Auditorium"
        },
        { 
          time: "16:30", 
          title: "Closing", 
          speaker: "Conference Committee",
          type: "ceremony", 
          icon: Mic, 
          color: "#f7b731",
          highlight: false,
          location: "Grand Auditorium"
        }
      ]
    }
  ];

  const currentDaySchedule = scheduleDays.find(day => day.day === activeDay);

  // Custom marker icon
  const customIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
  });

  const handleGetDirections = () => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${algiersLocation.lat},${algiersLocation.lng}`;
    window.open(url, '_blank');
  };

  return (
    <div className="app">
      {/* Enhanced Professional Navbar */}
      <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        <div className="nav-container">
          <div className="logo-container" onClick={() => scrollToSection('home')}>
            <div className="logo-wrapper">
              <img 
                src={logo}
                alt="NEXUS Logo"
                className="logo-img"
              />
            </div>
            <div className="logo-text">
              <span className="nexus">NEXUS</span>
              <span className="symposium">PhD Symposium 2026</span>
            </div>
          </div>
          
          <div className={`nav-menu ${mobileMenuOpen ? 'nav-menu-open' : ''}`}>
            <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>Home</a>
            <a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}>About</a>
            <a href="#schedule" onClick={(e) => { e.preventDefault(); scrollToSection('schedule'); }}>Schedule</a>
            <a href="#speakers" onClick={(e) => { e.preventDefault(); scrollToSection('speakers'); }}>Speakers</a>
            <a href="#location" onClick={(e) => { e.preventDefault(); scrollToSection('location'); }}>Location</a>
          </div>

          <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <section className="hero-section" id="home">
        <div className="particles"></div>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="hero-logo-large">
            <div className="orbit-ring"></div>
            <div className="orbit-ring orbit-ring-2"></div>
          </div>
          
          <h1 className="hero-title">
            <span className="title-nexus">NEXUS</span>
            <span className="title-phd">GLOBAL PHD SYMPOSIUM</span>
          </h1>
          
          <p className="hero-description">
            Join the premier gathering of doctoral researchers sharing groundbreaking discoveries and building the future of academia.
          </p>
          
          <div className="hero-details">
            <p className="event-date">From <span className="highlight">15</span> to <span className="highlight">16 December 2026</span></p>
            <p className="event-location"> Research Center - Algiers</p>
            <p className="event-location-sub">Algeria</p>
          </div>
          
          <div className="countdown-container">
            <div className="countdown-box">
              <div className="countdown-number">{String(timeLeft.days).padStart(2, '0')}</div>
              <div className="countdown-label">DAYS</div>
            </div>
            <div className="countdown-box">
              <div className="countdown-number">{String(timeLeft.hours).padStart(2, '0')}</div>
              <div className="countdown-label">HOURS</div>
            </div>
            <div className="countdown-box">
              <div className="countdown-number">{String(timeLeft.minutes).padStart(2, '0')}</div>
              <div className="countdown-label">MINUTES</div>
            </div>
            <div className="countdown-box">
              <div className="countdown-number">{String(timeLeft.seconds).padStart(2, '0')}</div>
              <div className="countdown-label">SECONDS</div>
            </div>
          </div>
        </div>
        
        <div className="scroll-indicator">
          <div className="scroll-arrow"></div>
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="container">
          <div className="about-hero">
            <div className="about-logo-section">
              <div className="floating-elements">
                <div className="float-circle"></div>
                <div className="float-circle"></div>
                <div className="float-circle"></div>
              </div>
              <div className="about-logo-container">
                <div className="logo-orbit"></div>
                <div className="logo-orbit logo-orbit-2"></div>
                <div className="logo-orbit logo-orbit-3"></div>
                <div className="about-logo-circle">
                  <img 
                    src={logo}
                    alt="NEXUS"
                    className="about-logo-img"
                  />
                </div>
              </div>
            </div>
            
            <div className="about-content">
              <span className="section-label">About Our Conference</span>
              <h2 className="section-title">Advancing Research Through Global Collaboration</h2>
             
              <div className="about-features-list">
                <div className="feature-list-item">
                  <div className="feature-icon-small"><ChevronRight /></div>
                  <div>
                    <h4>World-Class Speakers</h4>
                    <p>Learn from leading researchers and Nobel laureates</p>
                  </div>
                </div>
                <div className="feature-list-item">
                  <div className="feature-icon-small"><ChevronRight /></div>
                  <div>
                    <h4>Networking Excellence</h4>
                    <p>Connect with peers and potential collaborators globally</p>
                  </div>
                </div>
                <div className="feature-list-item">
                  <div className="feature-icon-small"><ChevronRight /></div>
                  <div>
                    <h4>Career Development</h4>
                    <p> publishing, grants, and academic careers</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="schedule-section" id="schedule">
        <div className="schedule-background">
          <div className="schedule-pattern"></div>
        </div>
        <div className="container">
          <div className="section-header-center">
            <span className="section-label">Event Schedule</span>
            <h2 className="section-title">Two Days of Academic Excellence</h2>
            <p className="section-subtitle">Simple schedule overview for quick reference</p>
          </div>
          
          <div className="schedule-container">
            <div className="schedule-tabs">
              {scheduleDays.map((day) => (
                <button
                  key={day.day}
                  className={`day-tab ${activeDay === day.day ? 'active' : ''}`}
                  onClick={() => setActiveDay(day.day)}
                  style={{
                    '--day-color': day.color,
                    background: activeDay === day.day ? day.gradient : 'transparent'
                  }}
                >
                  <span className="day-tab-number">Day {day.day}</span>
                  <span className="day-tab-date">{day.date.split(',')[0]}</span>
                </button>
              ))}
            </div>

            <div className="simple-schedule-card">
              <div className="simple-schedule-header">
                <div className="day-info">
                  <span className="day-label">DAY {currentDaySchedule.day}</span>
                  <span className="day-date">{currentDaySchedule.date}</span>
                </div>
                <div className="day-tagline">
                  <Star size={16} />
                  <span>{currentDaySchedule.tagline}</span>
                </div>
              </div>

              <div className="simple-schedule-list">
                {currentDaySchedule.schedule.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div 
                      key={index} 
                      className={`simple-schedule-item ${item.highlight ? 'highlight' : ''}`}
                    >
                      <div className="item-time">
                        <Clock size={14} />
                        <strong>{item.time}</strong>
                      </div>
                      <div className="item-details">
                        <div className="item-main">
                          <h4>{item.title}</h4>
                          <div className="item-meta">
                            <div className="meta-speaker">
                              <Users size={12} />
                              <span>{item.speaker}</span>
                            </div>
                            <div className="meta-location">
                              <MapPin size={12} />
                              <span>{item.location}</span>
                            </div>
                          </div>
                        </div>
                        <div className="item-type" style={{ color: item.color }}>
                          <Icon size={14} />
                          <span>{item.type}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="speakers-section" id="speakers">
        <div className="container">
          <div className="section-header-center">
            <span className="section-label">Distinguished Speakers</span>
            <h2 className="section-title">Learn From The Best</h2>
            <p className="section-subtitle2" >World-renowned experts sharing their knowledge and experience</p>
          </div>

          <div className="speakers-grid">
            {speakers.map((speaker, index) => (
              <div key={index} className="speaker-card">
                <div className="speaker-image-wrapper">
                  <div className="speaker-ring speaker-ring-1"></div>
                  <div className="speaker-ring speaker-ring-2"></div>
                  <div className="speaker-ring speaker-ring-3"></div>
                  <img src={speaker.image} alt={speaker.name} className="speaker-image" />
                  <div className="speaker-glow"></div>
                </div>
                <div className="speaker-content">
                  <h3>{speaker.name}</h3>
                  <p className="speaker-title">{speaker.title}</p>
                  <p className="speaker-topic">{speaker.topic}</p>
                  <p className="speaker-affiliation">{speaker.affiliation}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* New Location Section */}
      <section className="location-section" id="location">
        <div className="container">
          <div className="section-header-center">
            <span className="section-label2">Venue Location</span>
            <h2 className="section-title">Conference Venue</h2>
            <p className="section-subtitle2">Find your way to NEXUS 2026 in Algiers</p>
          </div>

          <div className="location-container">
            <div className="location-info">
              <div className="venue-details">
                <div className="venue-header">
                  <div className="venue-icon">
                    <MapPin size={32} />
                  </div>
                  <div>
                    <h3>{algiersLocation.name}</h3>
                    <p className="venue-address">{algiersLocation.address}</p>
                  </div>
                </div>

                <div className="venue-contact-info">
                  <div className="contact-item">
                    <Phone size={18} />
                    <span>{algiersLocation.contact}</span>
                  </div>
                  <div className="contact-item">
                    <Mail size={18} />
                    <span>{algiersLocation.email}</span>
                  </div>
                  <div className="contact-item">
                    <Globe size={18} />
                    <span>www.nexus2026.dz</span>
                  </div>
                </div>

               

                <button className="directions-btn" onClick={handleGetDirections}>
                  <Navigation size={18} />
                  <span>Get Directions</span>
                </button>
              </div>
            </div>

            <div className="location-map">
              {mapLoaded && (
                <MapContainer
                  center={[algiersLocation.lat, algiersLocation.lng]}
                  zoom={15}
                  scrollWheelZoom={true}
                  style={{ height: '100%', width: '100%', borderRadius: '15px' }}
                >
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  <Marker position={[algiersLocation.lat, algiersLocation.lng]} icon={customIcon}>
                    <Popup>
                      <strong>{algiersLocation.name}</strong><br />
                      {algiersLocation.address}
                    </Popup>
                  </Marker>
                </MapContainer>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-overlay"></div>
        <div className="container">
          <div className="cta-content">
            <h2>Be Part of Something Extraordinary</h2>
            <p>Join hundreds of doctoral researchers from around the globe at NEXUS 2026</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;