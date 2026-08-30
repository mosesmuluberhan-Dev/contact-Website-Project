import React, { useState } from 'react';

const CONTACTS = [
  { 
    id: 1, 
    name: "Moses Muluberhan", 
    role: "DevOps Engineer", 
    email: "Musem@gmail.com", 
    phone: "+251 9-32-08-43-11", 
    location: "Addis Ababa, Ethiopia",
    avatar: "images.jpeg"
  },
  { 
    id: 2, 
    name: "Yohannis Beyene", 
    role: "Product Designer", 
    email: "YohannisB@gmail.com", 
    phone: "+251 9-43-00-76-21", 
    location: "Addis Ababa, Ethiopia",
    avatar: "images (1).jpeg"
  },
  { 
    id: 3, 
    name: "Mikael Moges", 
    role: "Engineering Lead", 
    email: "MikaelM@gmail.com", 
    phone: "+1 (555) 018-7744", 
    location: "Addis Ababa, Ethiopia",
    avatar: "images (3).jpeg"
  },
  { 
    id: 4, 
    name: "Abraham Wolde", 
    role: "Frontend Developer", 
    email: "AbrahamW@gmail.com", 
    phone: "+251 9-11-04-32-09", 
    location: "Addis Ababa, Ethiopia",
    avatar: "images (4).jpeg"
  },
  { 
    id: 5, 
    name: "Sisay Shewa", 
    role: "Security Analyst", 
    email: "SisayS@gmail.com", 
    phone: "+251 9-43-21-76-45", 
    location: "Addis Ababa, Ethiopia",
    avatar: "images (5).jpeg"
  }
];

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredContacts = CONTACTS.filter((contact) => {
    const query = searchTerm.toLowerCase();
    return (
      contact.name.toLowerCase().includes(query) ||
      contact.email.toLowerCase().includes(query) ||
      contact.role.toLowerCase().includes(query) ||
      contact.location.toLowerCase().includes(query)
    );
  });

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Team Directory</h1>
        <p style={styles.subtitle}>Search contact details by name, role, email, or location.</p>
        <input
          type="text"
          placeholder="Search contacts..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={styles.searchInput}
        />
      </header>

      <main style={styles.grid}>
        {filteredContacts.length > 0 ? (
          filteredContacts.map((contact) => (
            <div key={contact.id} style={styles.card}>
              <img 
                src={contact.avatar} 
                alt={contact.name} 
                style={styles.image}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(contact.name)}&background=0284c7&color=fff`;
                }}
              />
              <h2 style={styles.name}>{contact.name}</h2>
              <span style={styles.badge}>{contact.role}</span>
              
              <div style={styles.details}>
                <p style={styles.detailRow}><strong>Email:</strong> {contact.email}</p>
                <p style={styles.detailRow}><strong>Phone:</strong> {contact.phone}</p>
                <p style={styles.detailRow}><strong>Location:</strong> {contact.location}</p>
              </div>
            </div>
          ))
        ) : (
          <p style={styles.noResults}>No contacts match "{searchTerm}".</p>
        )}
      </main>
    </div>
  );
}

const styles = {
  container: { maxWidth: '900px', margin: '0 auto', padding: '40px 20px', fontFamily: 'system-ui, sans-serif', color: '#1a1a1a' },
  header: { textAlign: 'center', marginBottom: '32px' },
  title: { fontSize: '2rem', marginBottom: '8px' },
  subtitle: { color: '#666', marginBottom: '20px' },
  searchInput: { width: '100%', maxWidth: '400px', padding: '12px 16px', fontSize: '1rem', border: '1px solid #ccc', borderRadius: '8px', outline: 'none' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '20px' },
  card: { padding: '24px', border: '1px solid #e2e8f0', borderRadius: '12px', backgroundColor: '#fff', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', textAlign: 'center' },
  image: { width: '72px', height: '72px', borderRadius: '50%', objectFit: 'cover', margin: '0 auto 12px', display: 'block', border: '2px solid #e2e8f0' },
  name: { fontSize: '1.2rem', margin: '0 0 4px 0' },
  badge: { display: 'inline-block', fontSize: '0.8rem', color: '#0369a1', backgroundColor: '#e0f2fe', padding: '4px 8px', borderRadius: '4px', marginBottom: '16px' },
  details: { textAlign: 'left', fontSize: '0.9rem', color: '#4b5563' },
  detailRow: { margin: '6px 0' },
  noResults: { gridColumn: '1 / -1', textAlign: 'center', color: '#888', marginTop: '20px' }
};