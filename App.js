import React from 'react';
import './App.css';

// Tera apna unique data set
const myNetwork = [
  { id: 1, name: "Ehtesham Arshad", location: "Shahdara Town, Lahore", phone: "(+92)-300-1234567", photo: "https://i.pravatar.cc/150?img=68" },
  { id: 2, name: "Asmar Naeem", location: "Toba Tek Singh, Punjab", phone: "(+92)-321-9876543", photo: "https://i.pravatar.cc/150?img=33" },
  { id: 3, name: "Mahtab Noor", location: "Sheikhupura, Punjab", phone: "(+92)-333-4567890", photo: "https://i.pravatar.cc/150?img=12" },
  { id: 4, name: "Museeb Ahmed", location: "Cantt Area, Lahore", phone: "(+92)-345-1122334", photo: "https://i.pravatar.cc/150?img=59" },
  { id: 5, name: "Mahad Javaid", location: "DHA Phase 6, Lahore", phone: "(+92)-301-5566778", photo: "https://i.pravatar.cc/150?img=11" },
  { id: 6, name: "Hassan Hamdani", location: "Johar Town, Lahore", phone: "(+92)-312-9988776", photo: "https://i.pravatar.cc/150?img=53" },
  { id: 7, name: "Faizan Amir", location: "Gulberg III, Faisalabad", phone: "(+92)-300-4433221", photo: "https://i.pravatar.cc/150?img=60" },
  { id: 8, name: "Rehan Irfan", location: "Ali Town, Lahore", phone: "(+92)-322-6655443", photo: "https://i.pravatar.cc/150?img=32" }
];

function App() {
  return (
    <div className="app-wrapper">
      {/* Sidebar with Network Theme */}
      <aside className="sidebar-nav">
        <div className="brand-name">CONNECT</div>
        <nav className="nav-links">
          <a href="#" className="nav-item">Dashboard</a>
          <a href="#" className="nav-item">Messages</a>
          <a href="#" className="nav-item active-nav">My Network</a>
          <a href="#" className="nav-item">Events</a>
          <a href="#" className="nav-item">Groups</a>
        </nav>
        <div className="nav-label">SYSTEM</div>
        <nav className="nav-links">
          <a href="#" className="nav-item">Settings</a>
          <a href="#" className="nav-item">Support</a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="content-area">
        <header className="top-header">
          <h1>My Network</h1>
          <span className="breadcrumb-path">Home / My Network</span>
        </header>

        <div className="network-grid">
          {myNetwork.map((person) => (
            <div key={person.id} className="member-card">
              <img src={person.photo} alt={person.name} className="member-img" />
              <h3 className="member-name">{person.name}</h3>
              <p className="member-location">📍 {person.location}</p>
              <p className="member-phone">📞 {person.phone}</p>
              <button className="details-btn">Details</button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;